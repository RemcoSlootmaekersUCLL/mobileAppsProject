import { StyleSheet, View } from "react-native";
import { Text } from "@/components/primitives/Text";
import { color } from "@/theme/colors";
import { spacing } from "@/theme/spacing";

export default function PendingApplicationNotice() {
  return (
    <View style={styles.card}>
      <Text size="xl" weight="bold" color={color.ink}>
        Aanvraag ontvangen
      </Text>
      <Text size="md" color={color.muted}>
        Bedankt voor je aanmelding. We controleren je professionele gegevens. Je
        krijgt pas toegang tot de psychologenomgeving nadat je aanvraag is
        goedgekeurd. Je zal op de hoogte gehouden worden via email.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: color.canvas,
    borderRadius: 16,
    padding: spacing.md,
    gap: 10,
  },
});
