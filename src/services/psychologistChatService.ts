import { PsychologistChat, PsychologistChatsResponse } from "@/types";
import { supabase } from "./pingService";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseChat(value: unknown): PsychologistChat {
  if (
    !isRecord(value) ||
    typeof value.id !== "string" ||
    typeof value.nickname !== "string" ||
    typeof value.topic !== "string" ||
    typeof value.createdAt !== "string"
  ) {
    throw new Error("De server stuurde een ongeldig gesprek terug.");
  }

  return {
    id: value.id,
    nickname: value.nickname,
    topic: value.topic,
    createdAt: value.createdAt,
  };
}

export async function listPsychologistChats(): Promise<PsychologistChatsResponse> {
  const { data, error } = await supabase.functions.invoke("psychologist-chats");

  if (error) throw error;

  if (
    !isRecord(data) ||
    !Array.isArray(data.available) ||
    !Array.isArray(data.assigned)
  ) {
    throw new Error("De server stuurde een ongeldige gesprekkenlijst terug.");
  }

  return {
    available: data.available.map(parseChat),
    assigned: data.assigned.map(parseChat),
  };
}

export async function claimPsychologistChat(
  conversationId: string,
): Promise<PsychologistChat> {
  const { data, error } = await supabase.functions.invoke(
    "claim-conversation",
    { body: { conversationId } },
  );

  if (error) throw error;

  if (!isRecord(data) || !("conversation" in data)) {
    throw new Error("Kon het gesprek niet toewijzen.");
  }

  return parseChat(data.conversation);
}
