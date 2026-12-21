import { StyleSheet, View } from "react-native";
import { Text } from "@/components/primitives/Text";
import { spacing } from "@/theme/spacing";
import { AppColors } from "@/theme/colors";
import { useAppColors } from "@/hooks/useAppColors";

export default function PendingApplicationNotice() {
  const { colors } = useAppColors();
  const styles = createStyles(colors);

  return (
    <View style={styles.card}>
      <Text size="xl" weight="bold" color={colors.ink}>
        Aanvraag ontvangen
      </Text>
      <Text size="md" color={colors.muted}>
        Bedankt voor je aanmelding. We controleren je professionele gegevens. Je
        krijgt pas toegang tot de psychologenomgeving nadat je aanvraag is
        goedgekeurd. Je zal op de hoogte gehouden worden via email.
      </Text>
    </View>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    card: {
      backgroundColor: colors.canvas,
      borderRadius: 16,
      padding: spacing.md,
      gap: 10,
    },
  });
}
