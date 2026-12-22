import {
  ChatMessage,
  ChatSnapshot,
  CreateConversationInput,
  CreateConversationResponse,
} from "@/types";
import { supabase } from "./pingService";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isChatMessage(value: unknown): value is ChatMessage {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    (value.sender_type === "system" ||
      value.sender_type === "visitor" ||
      value.sender_type === "psychologist") &&
    (typeof value.sender_user_id === "string" ||
      value.sender_user_id === null) &&
    typeof value.body === "string" &&
    typeof value.created_at === "string"
  );
}

function parseChatSnapshot(value: unknown): ChatSnapshot {
  if (
    !isRecord(value) ||
    !Array.isArray(value.messages) ||
    typeof value.isConnected !== "boolean"
  ) {
    throw new Error("Ongeldig antwoord bij het ophalen van berichten.");
  }

  const messages = value.messages.filter(isChatMessage);

  if (messages.length !== value.messages.length) {
    throw new Error("De server stuurde ongeldige berichten terug.");
  }

  const participantName = value.participantName;
  if (typeof participantName !== "string" && participantName !== null) {
    throw new Error("De server stuurde geen geldige deelnemersnaam terug.");
  }

  return { messages, isConnected: value.isConnected, participantName };
}

export async function createGuestConversation(
  input: CreateConversationInput,
): Promise<CreateConversationResponse> {
  const { data, error } = await supabase.functions.invoke(
    "create-conversation",
    { body: input },
  );

  if (error) throw error;

  if (
    !data ||
    typeof data.conversationId !== "string" ||
    typeof data.guestToken !== "string"
  ) {
    throw new Error("The server returned an invalid conversation response.");
  }

  return data;
}

export async function getMessages(
  conversationId: string,
  guestToken: string,
): Promise<ChatSnapshot> {
  const { data, error } = await supabase.functions.invoke("get-messages", {
    body: { conversationId, guestToken },
  });

  if (error) throw error;
  return parseChatSnapshot(data);
}

export async function sendMessage(
  conversationId: string,
  guestToken: string,
  message: string,
) {
  const { error } = await supabase.functions.invoke("send-message", {
    body: { conversationId, guestToken, body: message },
  });

  if (error) throw error;
}

export async function getPsychologistMessages(
  conversationId: string,
): Promise<ChatSnapshot> {
  const { data, error } = await supabase.functions.invoke<unknown>(
    "get-psychologist-messages",
    { body: { conversationId } },
  );

  if (error) throw error;
  return parseChatSnapshot(data);
}

export async function sendPsychologistMessage(
  conversationId: string,
  message: string,
): Promise<void> {
  const { error } = await supabase.functions.invoke(
    "send-psychologist-message",
    { body: { conversationId, body: message } },
  );

  if (error) throw error;
}

export async function getTopics(): Promise<string[]> {
  const { data, error } = await supabase.functions.invoke("get-topics");

  if (error) throw error;
  return data.topics;
}
