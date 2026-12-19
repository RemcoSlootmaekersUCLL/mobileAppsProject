import { CreateConversationInput, CreateConversationResponse } from "@/types";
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

export async function getMessages(conversationId: string, guestToken: string) {
  await supabase.functions.invoke("get-messages", {
    body: { conversationId, guestToken },
  });
}

export async function sendMessage(
  conversationId: string,
  guestToken: string,
  message: string,
) {
  await supabase.functions.invoke("send-message", {
    body: { conversationId, guestToken, body: message },
  });
}
