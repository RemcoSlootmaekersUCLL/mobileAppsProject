import { ScrollView, StyleSheet, View } from "react-native";
import { StyledButton } from "@/components/StyledButton";
import { Text } from "@/components/primitives/Text";
import type { ApplicationDecision, PsychologistApplication } from "@/types";
import ApplicationCard from "./ApplicationCard";
import { spacing } from "@/theme/spacing";
import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";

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
  const { colors } = useAppColors();
  const styles = createStyles(colors);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text size="xl" weight="bold" color={colors.ink}>
        Nieuwe psycholoogaanvragen
      </Text>
      <Text size="md" color={colors.muted}>
        Controleer de registratiegegevens en keur elke aanvraag goed of af.
      </Text>

      {error ? (
        <View accessibilityRole="alert" style={styles.error}>
          <Text size="sm" color={colors.alert}>
            {error}
          </Text>
        </View>
      ) : null}

      {loading ? (
        <Text size="md" color={colors.muted}>
          Aanvragen laden…
        </Text>
      ) : applications.length === 0 && !error ? (
        <Text size="md" color={colors.muted}>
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
          backgroundColor={colors.primary}
          textColor={colors.surface}
        />
      ) : null}
    </ScrollView>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    scroll: {
      flex: 1,
    },
    content: {
      padding: spacing.lg,
      paddingTop: spacing.md,
      paddingBottom: spacing.lg,
      gap: 16,
    },
    error: {
      backgroundColor: colors.alertSoft,
      borderRadius: 10,
      padding: spacing.md,
      color: colors.alert,
    },
  });
}
