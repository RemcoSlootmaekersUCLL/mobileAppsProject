import { CreateConversationResponse } from "@/types";
import * as SecureStore from "expo-secure-store";

const tokenKey = (conversationId: string) =>
  `guest-chat-token:${conversationId}`;

export async function saveGuestAccess({
  conversationId,
  guestToken,
}: CreateConversationResponse): Promise<void> {
  const key = tokenKey(conversationId);
  await SecureStore.setItemAsync(key, guestToken);
}

export async function loadGuestToken(
  conversationId: string,
): Promise<string | null> {
  const key = tokenKey(conversationId);
  return SecureStore.getItemAsync(key);
}
