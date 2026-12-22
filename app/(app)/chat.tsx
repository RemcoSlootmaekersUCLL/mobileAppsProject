import { useEffect, useRef, useState } from "react";
import { KeyboardAvoidingView, StyleSheet } from "react-native";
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
import { ChatHeader } from "@/components/chat/ChatHeader";
import { ChatMessageList } from "@/components/chat/ChatMessageList";
import { ChatComposer } from "@/components/chat/ChatComposer";
import CrisisModal from "@/components/CrisisModal";
import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";

export default function ChatScreen() {
  const params = useLocalSearchParams<{
    conversationId?: string | string[];
  }>();
  const conversationId = Array.isArray(params.conversationId)
    ? params.conversationId[0]
    : params.conversationId;

  const role = useAuthStore((state) => state.user?.role);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hadAuthenticatedSession = useRef(isAuthenticated);
  const isPsychologist = useRef(role === "psychologist").current;
  const activeConversationId = useChatStore(
    (state) => state.activeConversationId,
  );
  const setConnectedConversationId = useChatStore(
    (state) => state.setConnectedConversationId,
  );
  if (isAuthenticated) {
    hadAuthenticatedSession.current = true;
  }

  const { colors } = useAppColors();
  const styles = createStyles(colors);

  const [guestToken, setGuestToken] = useState<string | null>(null);
  const [chatSnapshot, setChatSnapshot] = useState<ChatSnapshot | null>(null);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [crisisOpen, setCrisisOpen] = useState(false);
  const [snapshotConversationId, setSnapshotConversationId] = useState<
    string | null
  >(null);

  useEffect(() => {
    if (isPsychologist) return;

    let cancelled = false;

    async function restoreGuestAccess() {
      if (!conversationId) {
        setError("Gesprek niet gevonden.");
        setLoading(false);
        return;
      }

      if (activeConversationId !== conversationId) {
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
  }, [conversationId, isPsychologist, activeConversationId]);

  useEffect(() => {
    if (!conversationId) {
      setError("Gesprek niet gevonden.");
      setLoading(false);
      return;
    }

    if (
      (isPsychologist || hadAuthenticatedSession.current) &&
      !isAuthenticated
    ) {
      return;
    }
    if (!isPsychologist && !guestToken) return;

    setLoading(true);
    setError(null);

    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;

    async function refreshMessages() {
      try {
        const result = isPsychologist
          ? await getPsychologistMessages(conversationId!)
          : await getMessages(conversationId!, guestToken!);

        if (active) {
          setChatSnapshot(result);
          setSnapshotConversationId(conversationId!);
          setConnectedConversationId(
            result.isConnected ? conversationId! : null,
          );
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
  }, [
    conversationId,
    guestToken,
    isPsychologist,
    isAuthenticated,
    setConnectedConversationId,
  ]);

  async function handleSend() {
    const body = draft.trim();

    if (
      !body ||
      !conversationId ||
      activeConversationId !== conversationId ||
      !currentSnapshot ||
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
      setSnapshotConversationId(conversationId);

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

  const currentSnapshot =
    snapshotConversationId === conversationId ? chatSnapshot : null;

  const canSend =
    activeConversationId === conversationId &&
    Boolean(currentSnapshot) &&
    (isPsychologist || Boolean(guestToken));

  const visibleMessages = currentSnapshot?.messages ?? [];

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={styles.container}>
        <ChatHeader
          isPsychologist={isPsychologist}
          onBack={() => router.back()}
          onOpenCrisis={() => setCrisisOpen(true)}
          participantName={currentSnapshot?.participantName ?? null}
        />

        <ChatMessageList
          loading={loading}
          hasSnapshot={Boolean(currentSnapshot)}
          messages={visibleMessages}
          isPsychologist={isPsychologist}
          error={error}
          participantName={currentSnapshot?.participantName ?? null}
        />

        <ChatComposer
          draft={draft}
          onDraftChange={setDraft}
          onSend={() => void handleSend()}
          sending={sending}
          canSend={canSend}
        />
      </KeyboardAvoidingView>
      <CrisisModal visible={crisisOpen} onClose={() => setCrisisOpen(false)} />
    </SafeAreaView>
  );
}
function createStyles(colors: AppColors) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.canvas },
    container: { flex: 1 },
  });
}
