import { useAuthStore } from "@/state/useAuthStore";
import { color } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { Text, StyleSheet, View } from "react-native";

const APP_NAME = "AnoTalks";

const Header = () => {
  const user = useAuthStore((state) => state.user);
  const displayName = user?.name?.trim() || "Anoniem";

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

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: spacing.md,
  },
  appName: {
    fontSize: 20,
    color: color.ink,
    letterSpacing: 0.3,
  },
  anonDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: color.primary,
    marginRight: spacing.sm,
  },
  anonText: { fontSize: 13, color: color.muted },
  anonBadge: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: color.line,
    backgroundColor: color.surface,
    borderRadius: 999,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
});

export default Header;
