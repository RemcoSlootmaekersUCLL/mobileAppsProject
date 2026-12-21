import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import type { ChatMessage } from "@/types";
import { spacing } from "@/theme/spacing";
import { useCallback, useRef } from "react";
import { useFocusEffect } from "expo-router";
import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";

interface ChatMessageListProps {
  loading: boolean;
  hasSnapshot: boolean;
  messages: ChatMessage[];
  isPsychologist: boolean;
  error: string | null;
  participantName: string | null;
}

export function ChatMessageList({
  loading,
  hasSnapshot,
  messages,
  isPsychologist,
  error,
  participantName,
}: ChatMessageListProps) {
  const listRef = useRef<FlatList<ChatMessage>>(null);
  const { colors } = useAppColors();
  const styles = createStyles(colors);

  useFocusEffect(
    useCallback(() => {
      if (loading || !hasSnapshot) return;

      const timer = setTimeout(() => {
        listRef.current?.scrollToEnd({ animated: false });
      }, 100);

      return () => clearTimeout(timer);
    }, [loading, hasSnapshot, messages.length]),
  );

  if (loading) {
    return <ActivityIndicator style={styles.loader} color={colors.muted} />;
  }

  if (!hasSnapshot) {
    return (
      <Text style={styles.error}>
        {error ?? "Gesprek kon niet worden geladen."}
      </Text>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        style={styles.list}
        contentContainerStyle={styles.messageList}
        data={messages}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => {
          setTimeout(() => {
            listRef.current?.scrollToEnd({ animated: false });
          }, 100);
        }}
        renderItem={({ item }) => {
          const isSystem = item.sender_type === "system";
          const isOwnMessage = isPsychologist
            ? item.sender_type === "psychologist"
            : item.sender_type === "visitor";

          const senderLabel = isSystem
            ? "[Systeem]"
            : isOwnMessage
              ? "Jij"
              : `${participantName ?? (isPsychologist ? "Bezoeker" : "Psycholoog")}`;

          return (
            <View
              style={[
                styles.bubble,
                isOwnMessage ? styles.ownBubble : styles.otherBubble,
              ]}
            >
              <Text style={styles.sender}>{senderLabel}</Text>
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
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    container: { flex: 1 },
    loader: { flex: 1 },
    list: { flex: 1 },
    messageList: {
      padding: spacing.md,
      gap: 10,
      flexGrow: 1,
      justifyContent: "flex-end",
    },
    bubble: { maxWidth: "82%", padding: spacing.sm, borderRadius: 16 },
    ownBubble: {
      alignSelf: "flex-end",
      backgroundColor: colors.primarySoft,
    },
    otherBubble: {
      alignSelf: "flex-start",
      backgroundColor: colors.surface,
    },
    messageText: { color: colors.ink, fontSize: 16 },
    empty: { color: colors.muted, textAlign: "center", marginTop: spacing.lg },
    error: {
      color: colors.alert,
      backgroundColor: colors.alertSoft,
      padding: spacing.sm,
      marginHorizontal: spacing.md,
      marginBottom: spacing.sm,
      borderRadius: 8,
    },
    sender: {
      color: colors.muted,
      fontSize: 12,
    },
  });
}
