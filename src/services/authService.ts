import type { AppRole, User } from "../types/User";
import { supabase } from "./pingService";
import type { AuthUser as SupabaseUser } from "@supabase/supabase-js";

export async function login(email: string, password: string): Promise<User> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;

  if (!data.user || !data.session) {
    throw new Error("Er ging iets mis. Probeer het opnieuw of contacteer ons.");
  }

  return mapSupabaseUser(data.user, data.session.access_token, email);
}

export async function logout(): Promise<void> {
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) throw error;
}

function isAppRole(value: unknown): value is AppRole {
  return value === "admin" || value === "psychologist";
}

export function mapSupabaseUser(
  authUser: SupabaseUser,
  accessToken: string,
  fallbackEmail?: string,
): User {
  const metadata = authUser.user_metadata ?? {};
  const email = authUser.email ?? fallbackEmail?.trim() ?? "";

  const firstName =
    typeof metadata.first_name === "string" ? metadata.first_name.trim() : "";
  const lastName =
    typeof metadata.last_name === "string" ? metadata.last_name.trim() : "";
  const metadataName =
    typeof metadata.name === "string" ? metadata.name.trim() : "";

  return {
    id: authUser.id,
    email,
    name:
      [firstName, lastName].filter(Boolean).join(" ") ||
      metadataName ||
      email ||
      "User",
    token: accessToken,
    role: isAppRole(authUser.app_metadata?.app_role)
      ? authUser.app_metadata.app_role
      : null,
  };
}
