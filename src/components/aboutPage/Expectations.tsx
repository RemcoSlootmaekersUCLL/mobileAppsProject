import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { StyleSheet, View, Text } from "react-native";

const EXPECTATIONS = [
  "Een kort eerste gesprek",
  "Geen diagnose of behandeling",
  "Je deelt alleen wat jij wilt",
  "Je kunt altijd stoppen",
  "Dit is geen noodhulp",
];

const Expectations = () => {
  const { colors } = useAppColors();
  const styles = createStyles(colors);

  return (
    <View>
      <Text style={styles.title}>1. Je verwachtingen</Text>
      <View style={styles.list}>
        {EXPECTATIONS.map((i) => (
          <View key={i} style={styles.item}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.itemTitle}>{i}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    title: { fontSize: 22, color: colors.ink },
    list: { marginTop: spacing.sm },

    item: {
      flexDirection: "row",
      alignItems: "flex-start",
      paddingVertical: spacing.sm,
    },
    divider: { borderTopWidth: 1, borderTopColor: colors.line },

    bullet: {
      width: 22,
      fontSize: 18,
      lineHeight: 24,
      color: colors.ink,
    },
    itemTitle: {
      flex: 1,
      fontSize: 17,
      lineHeight: spacing.lg,
      color: colors.ink,
    },
  });
}

export default Expectations;
