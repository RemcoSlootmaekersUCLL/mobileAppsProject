import { spacing } from "@/theme/spacing";
import { Ionicons } from "@expo/vector-icons";
import { View, StyleSheet } from "react-native";
import { Text } from "@/components/primitives";
import { StyledButton } from "@/components/StyledButton";
import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";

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
  const { colors } = useAppColors();
  const styles = createStyles(colors);

  return (
    <View style={styles.screen}>
      <View style={styles.iconCircle}>
        <Ionicons name="finger-print" size={52} color={colors.primary} />
      </View>

      <Text size="xl" weight="bold" align="center">
        AnoTalks is vergrendeld
      </Text>
      <Text color={colors.muted} align="center">
        Verifieer je identiteit om verder te gaan.
      </Text>

      {error ? (
        <View accessibilityRole="alert" style={styles.error}>
          <Text color={colors.alert} align="center">
            {error}
          </Text>
        </View>
      ) : null}

      <StyledButton
        label="Ontgrendel met biometrie"
        onPress={onUnlock}
        isLoading={isUnlocking}
        backgroundColor={colors.primary}
        textColor={colors.surface}
        accessibilityLabel="Ontgrendel AnoTalks met biometrie"
      />
    </View>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      gap: spacing.md,
      padding: spacing.lg,
      backgroundColor: colors.canvas,
    },
    iconCircle: {
      width: 96,
      height: 96,
      borderRadius: 48,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primarySoft,
      marginBottom: spacing.sm,
    },
    error: {
      width: "100%",
      padding: spacing.md,
      borderRadius: 10,
      backgroundColor: colors.alertSoft,
      color: colors.alert,
    },
  });
}
