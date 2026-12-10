import { StyleSheet, View } from "react-native";
import { Text } from "@/components/primitives/Text";

export default function RegistrationIntro() {
  return (
    <View style={styles.container}>
      <Text size="xl" weight="bold" color={colors.ink}>
        Aanmelden als psycholoog
      </Text>
      <Text size="md" color={colors.ink}>
        Deze registratie is voor psychologen.
      </Text>
      <Text size="md" color={colors.ink}>
        Dien je gegevens in. We controleren je professionele registratie voordat
        je toegang krijgt tot het platform.
      </Text>
    </View>
  );
}

const colors = {
  ink: "#1B2A35",
  inkSoft: "#52626E",
};

const styles = StyleSheet.create({
  container: {
    gap: 8,
    marginBottom: 4,
  },
});
