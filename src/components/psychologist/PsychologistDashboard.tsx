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
import { spacing } from "@/theme/spacing";
import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";
import { StyledButton } from "../StyledButton";
import { useChatStore } from "@/state/useChatStore";

export default function PsychologistDashboard() {
  const [available, setAvailable] = useState<PsychologistChat[]>([]);
  const [assigned, setAssigned] = useState<PsychologistChat[]>([]);
  const [loading, setLoading] = useState(true);
  const [claimingId, setClaimingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { colors } = useAppColors();
  const styles = createStyles(colors);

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
          onPress={() => {
            useChatStore.getState().setActiveConversationId(chat.id);
            router.push({
              pathname: "/chat",
              params: { conversationId: chat.id },
            });
          }}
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
            {!loading ? (
              <StyledButton
                label="Vernieuwen"
                variant="secondary"
                onPress={() => void refresh()}
                backgroundColor={colors.primary}
                textColor={colors.surface}
              />
            ) : null}
          </Pressable>
        </View>

        {error && <Text style={styles.error}>{error}</Text>}

        {loading ? (
          <ActivityIndicator
            style={styles.loader}
            size="large"
            color={colors.primary}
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

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.canvas },
    content: {
      padding: spacing.xl,
      paddingBottom: spacing.lg,
      gap: 12,
    },
    headingRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    title: { color: colors.ink, fontSize: 24, fontWeight: "700" },
    refresh: { color: colors.primary, fontWeight: "600" },
    loader: { marginTop: spacing.xs },
    sectionTitle: {
      color: colors.ink,
      fontSize: 18,
      fontWeight: "600",
      marginTop: spacing.md,
    },
    card: {
      backgroundColor: colors.surface,
      borderColor: colors.line,
      borderRadius: 12,
      borderWidth: 1,
      gap: 10,
      padding: spacing.md,
    },
    topic: { color: colors.ink, fontSize: 17, fontWeight: "600" },
    nickname: { color: colors.muted, fontSize: 15 },
    button: {
      alignItems: "center",
      backgroundColor: colors.primary,
      borderRadius: 10,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.md,
    },
    disabledButton: { opacity: 0.6 },
    buttonText: { color: colors.surface, fontWeight: "600" },
    empty: { color: colors.muted, paddingVertical: spacing.sm },
    error: {
      backgroundColor: colors.alertSoft,
      borderRadius: 10,
      color: colors.alert,
      padding: spacing.sm,
    },
    openChat: {
      color: colors.primary,
      fontWeight: "600",
      marginTop: spacing.xs,
    },
  });
}
