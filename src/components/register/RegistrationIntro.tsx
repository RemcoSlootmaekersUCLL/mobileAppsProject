import { StyleSheet, View } from "react-native";
import { Text } from "@/components/primitives/Text";
import { AppColors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { useAppColors } from "@/hooks/useAppColors";

export default function RegistrationIntro() {
  const { colors } = useAppColors();
  const styles = createStyles(colors);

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
function createStyles(colors: AppColors) {
  return StyleSheet.create({
    container: {
      gap: 8,
      marginBottom: spacing.xs,
    },
  });
}
