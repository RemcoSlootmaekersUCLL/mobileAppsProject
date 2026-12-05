import type { PsychologistRegistration } from "@/types/PsychologistRegistration";
import { supabase } from "./pingService";

export async function registerPsychologist(
  input: PsychologistRegistration,
): Promise<void> {
  const { data, error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    options: {
      data: {
        registration_type: "psychologist",
        first_name: input.firstName,
        last_name: input.lastName,
        registration_number: input.registrationNumber,
      },
    },
  });

  if (error) {
    throw error;
  }

  if (!data.user) {
    throw new Error(
      "Supabase kon geen gebruiker terugsturen na het registeren.",
    );
  }
}
