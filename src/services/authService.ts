import type { AppRole, User } from "../types/User";
import { supabase } from "./pingService";

export async function login(email: string, password: string): Promise<User> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;

  if (!data.user || !data.session) {
    throw new Error("Er ging iets mis. Probeer het opnieuw of contacteer ons.");
  }

  const metadata = data.user.user_metadata ?? {};
  const appRole: AppRole = data.user.app_metadata?.app_role;
  const role =
    appRole === "admin" || appRole === "psychologist" ? appRole : null;
  const firstName =
    typeof metadata.first_name === "string" ? metadata.first_name.trim() : "";
  const lastName =
    typeof metadata.last_name === "string" ? metadata.last_name.trim() : "";
  const metadataName =
    typeof metadata.name === "string" ? metadata.name.trim() : "";

  return {
    id: data.user.id,
    email: data.user.email ?? email.trim(),
    name:
      [firstName, lastName].filter(Boolean).join(" ") ||
      metadataName ||
      data.user.email ||
      email.trim(),
    token: data.session.access_token,
    role,
  };
}

export async function logout(): Promise<void> {
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) throw error;
}
