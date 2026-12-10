import { supabase } from "./pingService";
import { PsychologistApplication } from "@/types";

type Decision = "approve" | "deny";

export async function listPendingApplications(): Promise<
  PsychologistApplication[]
> {
  const { data, error } = await supabase.functions.invoke<{
    applications: PsychologistApplication[];
  }>("list-applications", {
    method: "GET",
  });

  if (error) throw error;
  if (!data || !Array.isArray(data.applications)) {
    throw new Error("Invalid applications response from server.");
  }

  return data.applications;
}

export async function reviewApplication(
  userId: string,
  decision: Decision,
): Promise<void> {
  const { error } = await supabase.functions.invoke("review-application", {
    method: "POST",
    body: { userId, decision },
  });

  if (error) throw error;
}
