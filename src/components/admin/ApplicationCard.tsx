import { StyleSheet, View } from "react-native";
import { StyledButton } from "@/components/StyledButton";
import { Text } from "@/components/primitives/Text";
import type { ApplicationDecision, PsychologistApplication } from "@/types";

const colors = {
  ink: "#1B2A35",
  inkSoft: "#52626E",
  lake: "#2E6770",
  line: "#C9D4D9",
  white: "#FFFFFF",
  alert: "#A8433B",
  alertTint: "#F6E4E1",
};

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
      <Text size="lg" weight="bold" color={colors.ink}>
        {application.first_name} {application.last_name}
      </Text>
      <Text size="md" color={colors.inkSoft}>
        {application.email}
      </Text>
      <Text size="md" color={colors.inkSoft}>
        Inschrijvingsnummer: {application.registration_number}
      </Text>

      <View style={styles.actions}>
        <StyledButton
          label="Goedkeuren"
          onPress={() => onDecision("approve")}
          isLoading={busyDecision === "approve"}
          disabled={disabled}
          backgroundColor={colors.lake}
          textColor={colors.white}
        />
        <StyledButton
          label="Weigeren"
          onPress={() => onDecision("deny")}
          isLoading={busyDecision === "deny"}
          disabled={disabled}
          backgroundColor={colors.alertTint}
          textColor={colors.alert}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 16,
    padding: 18,
    gap: 8,
  },
  actions: { gap: 10, marginTop: 8 },
});
