import {
  ChatSnapshot,
  CreateConversationInput,
  CreateConversationResponse,
} from "@/types";
import { supabase } from "./pingService";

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
  if (
    !data ||
    !Array.isArray(data.messages) ||
    typeof data.isConnected !== "boolean"
  ) {
    throw new Error("Ongeldig 'berichten' antwoord van de server.");
  }

  return data;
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
