import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useFocusEffect } from "expo-router";
import Header from "@/components/Header";
import { claimPsychologistChat, listPsychologistChats } from "@/services";
import type { PsychologistChat } from "@/types/PsychologistChat";

const colors = {
  mist: "#EDF1F3",
  ink: "#1B2A35",
  inkSoft: "#52626E",
  lake: "#2E6770",
  line: "#C9D4D9",
  white: "#FFFFFF",
  alert: "#A8433B",
  alertTint: "#F6E4E1",
};

export default function PsychologistDashboard() {
  const [available, setAvailable] = useState<PsychologistChat[]>([]);
  const [assigned, setAssigned] = useState<PsychologistChat[]>([]);
  const [loading, setLoading] = useState(true);
  const [claimingId, setClaimingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const chats = await listPsychologistChats();
      setAvailable(chats.available);
      setAssigned(chats.assigned);
    } catch {
      setError("Gesprekken konden niet worden geladen. Probeer opnieuw.");
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void refresh();
    }, [refresh]),
  );

  async function assignToSelf(chat: PsychologistChat) {
    if (claimingId) return;

    setClaimingId(chat.id);
    setError(null);

    try {
      const claimed = await claimPsychologistChat(chat.id);

      setAvailable((current) =>
        current.filter((item) => item.id !== claimed.id),
      );
      setAssigned((current) => [
        claimed,
        ...current.filter((item) => item.id !== claimed.id),
      ]);
    } catch {
      setError(
        "Dit gesprek kon niet aan jou worden toegewezen. Vernieuw de lijst en probeer opnieuw.",
      );
    } finally {
      setClaimingId(null);
    }
  }

  function renderChat(chat: PsychologistChat, canAssign: boolean) {
    if (!canAssign) {
      return (
        <Pressable
          key={chat.id}
          style={styles.card}
          onPress={() =>
            router.push({
              pathname: "/chat",
              params: { conversationId: chat.id },
            })
          }
          accessibilityRole="button"
          accessibilityLabel={`Open gesprek over ${chat.topic}`}
        >
          <Text style={styles.topic}>{chat.topic}</Text>
          <Text style={styles.nickname}>{chat.nickname}</Text>
          <Text style={styles.openChat}>Open gesprek</Text>
        </Pressable>
      );
    }

    return (
      <View key={chat.id} style={styles.card}>
        <Text style={styles.topic}>{chat.topic}</Text>
        <Text style={styles.nickname}>{chat.nickname}</Text>

        {canAssign && (
          <Pressable
            onPress={() => void assignToSelf(chat)}
            disabled={claimingId !== null}
            accessibilityRole="button"
            style={[
              styles.button,
              claimingId !== null && styles.disabledButton,
            ]}
          >
            <Text style={styles.buttonText}>
              {claimingId === chat.id ? "Toewijzen..." : "Aan mezelf toewijzen"}
            </Text>
          </Pressable>
        )}
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Header />

        <View style={styles.headingRow}>
          <Text style={styles.title}>Gesprekken</Text>
          <Pressable
            onPress={() => void refresh()}
            disabled={loading}
            accessibilityRole="button"
          >
            <Text style={styles.refresh}>Vernieuwen</Text>
          </Pressable>
        </View>

        {error && <Text style={styles.error}>{error}</Text>}

        {loading ? (
          <ActivityIndicator
            style={styles.loader}
            size="large"
            color={colors.lake}
          />
        ) : (
          <>
            <Text style={styles.sectionTitle}>Beschikbaar</Text>
            {available.length ? (
              available.map((chat) => renderChat(chat, true))
            ) : (
              <Text style={styles.empty}>
                Er zijn momenteel geen beschikbare gesprekken.
              </Text>
            )}

            <Text style={styles.sectionTitle}>Mijn gesprekken</Text>
            {assigned.length ? (
              assigned.map((chat) => renderChat(chat, false))
            ) : (
              <Text style={styles.empty}>
                Je hebt nog geen gesprekken toegewezen gekregen.
              </Text>
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.mist },
  content: { padding: 22, paddingTop: 16, paddingBottom: 28, gap: 12 },
  headingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: { color: colors.ink, fontSize: 24, fontWeight: "700" },
  refresh: { color: colors.lake, fontWeight: "600" },
  loader: { marginTop: 24 },
  sectionTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "600",
    marginTop: 12,
  },
  card: {
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderRadius: 12,
    borderWidth: 1,
    gap: 10,
    padding: 16,
  },
  topic: { color: colors.ink, fontSize: 17, fontWeight: "600" },
  nickname: { color: colors.inkSoft, fontSize: 15 },
  button: {
    alignItems: "center",
    backgroundColor: colors.lake,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  disabledButton: { opacity: 0.6 },
  buttonText: { color: colors.white, fontWeight: "600" },
  empty: { color: colors.inkSoft, paddingVertical: 8 },
  error: {
    backgroundColor: colors.alertTint,
    borderRadius: 10,
    color: colors.alert,
    padding: 12,
  },
  openChat: { color: colors.lake, fontWeight: "600", marginTop: 4 },
});
