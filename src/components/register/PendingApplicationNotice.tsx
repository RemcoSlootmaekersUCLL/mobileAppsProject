import { StyleSheet, View } from "react-native";
import { Text } from "@/components/primitives/Text";
import { color } from "@/theme/colors";

export default function PendingApplicationNotice() {
  return (
    <View style={styles.card}>
      <Text size="xl" weight="bold" color={color.ink}>
        Aanvraag ontvangen
      </Text>
      <Text size="md" color={color.muted}>
        Bedankt voor je aanmelding. We controleren je professionele gegevens. Je
        krijgt pas toegang tot de psychologenomgeving nadat je aanvraag is
        goedgekeurd. Je zal op de hoogte gehouden worden via email. Ook zul je
        een email krijgen van Supabase.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: color.canvas,
    borderRadius: 16,
    padding: 20,
    gap: 10,
  },
});
