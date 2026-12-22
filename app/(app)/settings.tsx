import { Alert, View, StyleSheet, ScrollView, Text } from "react-native";
import { useAuthStore } from "@/state/useAuthStore";
import { useChatStore } from "@/state/useChatStore";
import { router } from "expo-router";
import { StyledButton } from "@/components/StyledButton";
import Header from "@/components/Header";
import { SafeAreaView } from "react-native-safe-area-context";
import { spacing } from "@/theme/spacing";
import { useAppColors } from "@/hooks/useAppColors";
import { ThemePreference, useThemeStore } from "@/state/useThemeStore";
import { AppColors } from "@/theme/colors";
import { ProfileInfo } from "@/components/profile/ProfileInfo";

export default function SettingsPage() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const { colors } = useAppColors();
  const styles = createStyles(colors);
  const preference = useThemeStore((state) => state.preference);
  const setPreference = useThemeStore((state) => state.setPreference);

  async function handleLogout() {
    const previous = useChatStore.getState();
    useChatStore.getState().resetConversation();

    try {
      await logout();
      router.replace("/");
    } catch {
      useChatStore
        .getState()
        .setActiveConversationId(previous.activeConversationId);
      useChatStore
        .getState()
        .setConnectedConversationId(previous.connectedConversationId);
      Alert.alert("Uitloggen mislukt.", "Probeer opnieuw.");
    }
  }

  const themeOptions: { value: ThemePreference; label: string }[] = [
    { value: "system", label: "Syteem" },
    { value: "dark", label: "Donker" },
    { value: "light", label: "Licht" },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Header />
        <Text style={styles.title}>Instellingen</Text>

        {user ? <ProfileInfo user={user} /> : null}

        <View style={[styles.themeSection, { borderBottomColor: colors.line }]}>
          <Text style={styles.setting}>Weergave</Text>
          <View style={styles.themeOptions}>
            {themeOptions.map(({ value, label }) => {
              const selected = preference === value;

              return (
                <View key={value} style={styles.themeOption}>
                  <StyledButton
                    label={label}
                    onPress={() => setPreference(value)}
                    backgroundColor={selected ? colors.primary : colors.surface}
                    textColor={selected ? colors.surface : colors.ink}
                    accessibilityLabel={`Weergavemodus: ${label}`}
                  />
                </View>
              );
            })}
          </View>
        </View>
        {user ? (
          <StyledButton
            label="Uitloggen"
            onPress={() => void handleLogout()}
            backgroundColor={colors.crisisSoft}
            textColor={colors.crisis}
          />
        ) : (
          <StyledButton
            label="Inloggen"
            onPress={() => router.replace("/login")}
            backgroundColor={colors.primary}
            textColor={colors.surface}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.canvas },
    content: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
      paddingBottom: spacing.lg,
    },
    title: { color: colors.ink, fontSize: 24, fontWeight: "700" },
    setting: { color: colors.ink, fontSize: 16 },
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: spacing.md,
      marginBottom: spacing.md,
      borderBottomWidth: 1,
    },
    themeSection: {
      paddingVertical: spacing.md,
      marginBottom: spacing.md,
      gap: spacing.sm,
      borderBottomWidth: 1,
    },
    themeOptions: {
      flexDirection: "row",
      gap: spacing.xs,
    },
    themeOption: {
      flex: 1,
    },
  });
}
