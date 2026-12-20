import { StyleSheet, View } from "react-native";
import { Text } from "@/components/primitives/Text";
import { color } from "@/theme/colors";
import { spacing } from "@/theme/spacing";

export default function RegistrationIntro() {
  return (
    <View style={styles.container}>
      <Text size="xl" weight="bold" color={color.ink}>
        Aanmelden als psycholoog
      </Text>
      <Text size="md" color={color.ink}>
        Deze registratie is voor psychologen.
      </Text>
      <Text size="md" color={color.ink}>
        Dien je gegevens in. We controleren je professionele registratie voordat
        je toegang krijgt tot het platform.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
    marginBottom: spacing.xs,
  },
});
