import { StyleSheet, View } from "react-native";
import { StyledButton } from "@/components/StyledButton";
import { Text } from "@/components/primitives/Text";
import type { ApplicationDecision, PsychologistApplication } from "@/types";
import { color } from "@/theme/colors";
import { spacing } from "@/theme/spacing";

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
  return (
    <View style={styles.card}>
      <Text size="lg" weight="bold" color={color.ink}>
        {application.first_name} {application.last_name}
      </Text>
      <Text size="md" color={color.muted}>
        {application.email}
      </Text>
      <Text size="md" color={color.muted}>
        Inschrijvingsnummer: {application.registration_number}
      </Text>

      <View style={styles.actions}>
        <StyledButton
          label="Goedkeuren"
          onPress={() => onDecision("approve")}
          isLoading={busyDecision === "approve"}
          disabled={disabled}
          backgroundColor={color.primary}
          textColor={color.primarySoft}
        />
        <StyledButton
          label="Weigeren"
          onPress={() => onDecision("deny")}
          isLoading={busyDecision === "deny"}
          disabled={disabled}
          backgroundColor={color.alertSoft}
          textColor={color.alert}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: color.surface,
    borderColor: color.line,
    borderWidth: 1,
    borderRadius: 16,
    padding: spacing.md,
    gap: 8,
  },
  actions: { gap: 10, marginTop: spacing.xs },
});
