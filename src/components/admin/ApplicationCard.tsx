import { StyleSheet, View } from "react-native";
import { StyledButton } from "@/components/StyledButton";
import { Text } from "@/components/primitives/Text";
import type { ApplicationDecision, PsychologistApplication } from "@/types";
import { spacing } from "@/theme/spacing";
import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";

interface Props {
  application: PsychologistApplication;
  busyDecision: ApplicationDecision["decision"] | null;
  disabled: boolean;
  onDecision: (decision: ApplicationDecision["decision"]) => void;
}

export default function ApplicationCard({
  application,
  busyDecision,
  disabled,
  onDecision,
}: Props) {
  const { colors } = useAppColors();
  const styles = createStyles(colors);

  return (
    <View style={styles.card}>
      <Text size="lg" weight="bold" color={colors.ink}>
        {application.first_name} {application.last_name}
      </Text>
      <Text size="md" color={colors.muted}>
        {application.email}
      </Text>
      <Text size="md" color={colors.muted}>
        Inschrijvingsnummer: {application.registration_number}
      </Text>

      <View style={styles.actions}>
        <StyledButton
          label="Goedkeuren"
          onPress={() => onDecision("approve")}
          isLoading={busyDecision === "approve"}
          disabled={disabled}
          backgroundColor={colors.primary}
          textColor={colors.primarySoft}
        />
        <StyledButton
          label="Weigeren"
          onPress={() => onDecision("deny")}
          isLoading={busyDecision === "deny"}
          disabled={disabled}
          backgroundColor={colors.alertSoft}
          textColor={colors.alert}
        />
      </View>
    </View>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      borderColor: colors.line,
      borderWidth: 1,
      borderRadius: 16,
      padding: spacing.md,
      gap: 8,
    },
    actions: { gap: 10, marginTop: spacing.xs },
  });
}
