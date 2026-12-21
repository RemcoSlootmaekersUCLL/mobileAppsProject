import { color } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { Ionicons } from "@expo/vector-icons";
import { View, StyleSheet } from "react-native";
import { Text } from "@/components/primitives";
import { StyledButton } from "@/components/StyledButton";

type Props = {
  onUnlock: () => void;
  isUnlocking: boolean;
  error: string | null;
};

export default function BiometricUnlockScreen({
  onUnlock,
  isUnlocking,
  error,
}: Props) {
  return (
    <View style={styles.screen}>
      <View style={styles.iconCircle}>
        <Ionicons name="finger-print" size={52} color={color.primary} />
      </View>

      <Text size="xl" weight="bold" align="center">
        AnoTalks is vergrendeld
      </Text>
      <Text color={color.muted} align="center">
        Verifieer je identiteit om verder te gaan.
      </Text>

      {error ? (
        <View accessibilityRole="alert" style={styles.error}>
          <Text color={color.alert} align="center">
            {error}
          </Text>
        </View>
      ) : null}

      <StyledButton
        label="Ontgrendel met biometrie"
        onPress={onUnlock}
        isLoading={isUnlocking}
        backgroundColor={color.primary}
        textColor={color.surface}
        accessibilityLabel="Ontgrendel AnoTalks met biometrie"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: color.canvas,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: color.primarySoft,
    marginBottom: spacing.sm,
  },
  error: {
    width: "100%",
    padding: spacing.md,
    borderRadius: 10,
    backgroundColor: color.alertSoft,
  },
});
