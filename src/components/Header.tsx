import { useAppColors } from "@/hooks/useAppColors";
import { useAuthStore } from "@/state/useAuthStore";
import { AppColors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { Text, StyleSheet, View } from "react-native";

const APP_NAME = "AnoTalks";

const Header = () => {
  const user = useAuthStore((state) => state.user);
  const displayName = user?.name?.trim() || "Anoniem";

  const { colors } = useAppColors();
  const styles = createStyles(colors);

  return (
    <View style={styles.header}>
      <Text style={styles.appName}>{APP_NAME}</Text>
      <View
        style={styles.anonBadge}
        accessible
        accessibilityLabel={
          user ? `Ingelogd als ${displayName}` : "Je identiteit is verborgen"
        }
      >
        <View style={styles.anonDot} />
        <Text style={styles.anonText}>{displayName}</Text>
      </View>
    </View>
  );
};

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginVertical: spacing.md,
    },
    appName: {
      fontSize: 20,
      color: colors.ink,
      letterSpacing: 0.3,
    },
    anonDot: {
      width: 7,
      height: 7,
      borderRadius: 4,
      backgroundColor: colors.primary,
      marginRight: spacing.sm,
    },
    anonText: { fontSize: 13, color: colors.muted },
    anonBadge: {
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.line,
      backgroundColor: colors.surface,
      borderRadius: 999,
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.sm,
    },
  });
}

export default Header;
