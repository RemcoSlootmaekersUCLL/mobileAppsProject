import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { useChatStore } from "@/state/useChatStore";
import { useAuthStore } from "@/state/useAuthStore";
import {
  getMessages,
  getPsychologistMessages,
  loadGuestToken,
  sendMessage,
  sendPsychologistMessage,
} from "@/services";
import type { ChatSnapshot } from "@/types";

export default function ChatScreen() {
  const params = useLocalSearchParams<{
    conversationId?: string | string[];
  }>();
  const conversationId = Array.isArray(params.conversationId)
    ? params.conversationId[0]
    : params.conversationId;

  const role = useAuthStore((state) => state.user?.role);
  const isPsychologist = role === "psychologist";
  const setConnectedConversationId = useChatStore(
    (state) => state.setConnectedConversationId,
  );

  const [guestToken, setGuestToken] = useState<string | null>(null);
  const [chatSnapshot, setChatSnapshot] = useState<ChatSnapshot | null>(null);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isPsychologist) return;

    let cancelled = false;

    async function restoreGuestAccess() {
      if (!conversationId) {
        setError("Gesprek niet gevonden.");
        setLoading(false);
        return;
      }

      try {
        const token = await loadGuestToken(conversationId);
        if (!token) throw new Error("Guest token not found.");
        if (!cancelled) setGuestToken(token);
      } catch {
        if (!cancelled) {
          setError("Je hebt geen toegang meer tot dit gesprek.");
          setLoading(false);
        }
      }
    }

    void restoreGuestAccess();

    return () => {
      cancelled = true;
    };
  }, [conversationId, isPsychologist]);

  useEffect(() => {
    if (!conversationId) {
      setError("Gesprek niet gevonden.");
      setLoading(false);
      return;
    }

    if (!isPsychologist && !guestToken) return;

    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;

    async function refreshMessages() {
      try {
        const result = isPsychologist
          ? await getPsychologistMessages(conversationId!)
          : await getMessages(conversationId!, guestToken!);

        if (active) {
          setChatSnapshot(result);
          if (!isPsychologist) {
            setConnectedConversationId(
              result.isConnected ? conversationId! : null,
            );
          }
          setError(null);
        }
      } catch (requestError) {
        if (active) {
          console.error("Could not load chat messages:", requestError);
          setError(
            "Berichten konden niet geladen worden. We proberen opnieuw.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
          timer = setTimeout(() => void refreshMessages(), 4000);
        }
      }
    }

    void refreshMessages();

    return () => {
      active = false;
      if (timer) clearTimeout(timer);
    };
  }, [conversationId, guestToken, isPsychologist, setConnectedConversationId]);

  async function handleSend() {
    const body = draft.trim();

    if (
      !body ||
      !conversationId ||
      !chatSnapshot ||
      (!isPsychologist && !guestToken) ||
      sending
    ) {
      return;
    }

    setSending(true);
    setError(null);

    try {
      if (isPsychologist) {
        await sendPsychologistMessage(conversationId, body);
      } else {
        await sendMessage(conversationId, guestToken!, body);
      }

      const snapshot = isPsychologist
        ? await getPsychologistMessages(conversationId)
        : await getMessages(conversationId, guestToken!);

      setChatSnapshot(snapshot);

      if (!isPsychologist) {
        setConnectedConversationId(
          snapshot.isConnected ? conversationId : null,
        );
      }

      setDraft("");
    } catch (sendError) {
      console.error("Could not send chat message:", sendError);
      setError("Bericht verzenden mislukt. Probeer opnieuw.");
    } finally {
      setSending(false);
    }
  }

  const canSend =
    Boolean(chatSnapshot) && (isPsychologist || Boolean(guestToken));

  const visibleMessages = chatSnapshot
    ? isPsychologist
      ? chatSnapshot.messages.filter((m) => m.sender_type !== "system")
      : chatSnapshot.messages
    : [];

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} accessibilityRole="button">
            <Text style={styles.back}>Terug</Text>
          </Pressable>
          <Text style={styles.title}>Gesprek</Text>
          <Text style={styles.subtitle}>
            {isPsychologist
              ? "Je chat als psycholoog."
              : "Je gebruikt je anonieme nickname."}
          </Text>
        </View>

        {loading ? (
          <ActivityIndicator style={styles.loader} color="#2E6770" />
        ) : chatSnapshot ? (
          <FlatList
            style={styles.list}
            contentContainerStyle={styles.messageList}
            data={visibleMessages}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => {
              const isOwnMessage = isPsychologist
                ? item.sender_type === "psychologist"
                : item.sender_type === "visitor";

              return (
                <View
                  style={[
                    styles.bubble,
                    isOwnMessage ? styles.ownBubble : styles.otherBubble,
                  ]}
                >
                  <Text style={styles.messageText}>{item.body}</Text>
                </View>
              );
            }}
            ListEmptyComponent={
              <Text style={styles.empty}>
                Nog geen berichten. Je kan het gesprek starten.
              </Text>
            }
          />
        ) : (
          <Text style={styles.error}>
            {error ?? "Gesprek kon niet worden geladen."}
          </Text>
        )}

        {error && chatSnapshot && <Text style={styles.error}>{error}</Text>}

        <View style={styles.composer}>
          <TextInput
            style={styles.input}
            value={draft}
            onChangeText={setDraft}
            placeholder="Typ een bericht..."
            multiline
            maxLength={4000}
            editable={!sending && canSend}
          />
          <Pressable
            onPress={() => void handleSend()}
            disabled={sending || !draft.trim() || !canSend}
            style={[
              styles.sendButton,
              (sending || !draft.trim() || !canSend) && styles.disabled,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Verstuur bericht"
          >
            <Text style={styles.sendText}>{sending ? "..." : "Verstuur"}</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#EDF1F3" },
  container: { flex: 1 },
  header: {
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#C9D4D9",
  },
  back: { color: "#2E6770", marginBottom: 8 },
  title: { color: "#1B2A35", fontSize: 22, fontWeight: "600" },
  subtitle: { color: "#52626E", marginTop: 4 },
  loader: { flex: 1 },
  list: { flex: 1 },
  messageList: { padding: 16, gap: 10, flexGrow: 1 },
  bubble: { maxWidth: "82%", padding: 12, borderRadius: 16 },
  ownBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#D3E4E2",
  },
  otherBubble: {
    alignSelf: "flex-start",
    backgroundColor: "#FFFFFF",
  },
  messageText: { color: "#1B2A35", fontSize: 16 },
  empty: { color: "#52626E", textAlign: "center", marginTop: 24 },
  error: {
    color: "#A8433B",
    backgroundColor: "#F6E4E1",
    padding: 10,
    marginHorizontal: 12,
    marginBottom: 10,
    borderRadius: 8,
  },
  composer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: "#C9D4D9",
  },
  input: {
    flex: 1,
    maxHeight: 120,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    color: "#1B2A35",
  },
  sendButton: {
    backgroundColor: "#2E6770",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
  },
  disabled: { opacity: 0.5 },
  sendText: { color: "#FFFFFF", fontWeight: "600" },
});
