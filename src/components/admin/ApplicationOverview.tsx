import { ScrollView, StyleSheet, View } from "react-native";
import { StyledButton } from "@/components/StyledButton";
import { Text } from "@/components/primitives/Text";
import type { ApplicationDecision, PsychologistApplication } from "@/types";
import ApplicationCard from "./ApplicationCard";
import { color } from "@/theme/colors";

interface Props {
  applications: PsychologistApplication[];
  loading: boolean;
  error: string | null;
  busy: ApplicationDecision | null;
  onRefresh: () => void;
  onReview: (
    application: PsychologistApplication,
    decision: ApplicationDecision["decision"],
  ) => void;
}

export default function ApplicationOverview({
  applications,
  loading,
  error,
  busy,
  onRefresh,
  onReview,
}: Props) {
  return (
    <ScrollView
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text size="xl" weight="bold" color={color.ink}>
        Nieuwe psycholoogaanvragen
      </Text>
      <Text size="md" color={color.muted}>
        Controleer de registratiegegevens en keur elke aanvraag goed of af.
      </Text>

      {error ? (
        <View accessibilityRole="alert" style={styles.error}>
          <Text size="sm" color={color.alert}>
            {error}
          </Text>
        </View>
      ) : null}

      {loading ? (
        <Text size="md" color={color.muted}>
          Aanvragen laden…
        </Text>
      ) : applications.length === 0 && !error ? (
        <Text size="md" color={color.muted}>
          Er zijn geen aanvragen die nog beoordeeld moeten worden.
        </Text>
      ) : (
        applications.map((application) => (
          <ApplicationCard
            key={application.user_id}
            application={application}
            busyDecision={
              busy?.psychologistId === application.user_id
                ? busy.decision
                : null
            }
            disabled={busy !== null}
            onDecision={(decision) => onReview(application, decision)}
          />
        ))
      )}

      {!loading ? (
        <StyledButton
          label="Vernieuwen"
          variant="secondary"
          onPress={onRefresh}
          backgroundColor={color.primary}
          textColor={color.surface}
        />
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 22, paddingTop: 16, paddingBottom: 28, gap: 16 },
  error: {
    backgroundColor: color.alertSoft,
    borderRadius: 10,
    padding: 12,
  },
});
