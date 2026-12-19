import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";
import type { CreateConversationResponse } from "@/types";

const tokenKey = (conversationId: string) =>
  `guest-chat-token-r${conversationId}`;

export async function saveGuestAccess({
  conversationId,
  guestToken,
}: CreateConversationResponse): Promise<void> {
  const key = tokenKey(conversationId);

  if (Platform.OS === "web") {
    window.sessionStorage.setItem(key, guestToken);
    return;
  }

  await SecureStore.setItemAsync(key, guestToken);
}

export async function loadGuestToken(
  conversationId: string,
): Promise<string | null> {
  const key = tokenKey(conversationId);

  if (Platform.OS === "web") {
    return window.sessionStorage.getItem(key);
  }

  return SecureStore.getItemAsync(key);
}
