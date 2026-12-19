import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import type { ChatMessage } from "@/types";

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
  if (loading) {
    return <ActivityIndicator style={styles.loader} color="#2E6770" />;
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
        style={styles.list}
        contentContainerStyle={styles.messageList}
        data={messages}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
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

const styles = StyleSheet.create({
  container: { flex: 1 },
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
  sender: {
    color: "#52626E",
    fontSize: 12,
  },
});
