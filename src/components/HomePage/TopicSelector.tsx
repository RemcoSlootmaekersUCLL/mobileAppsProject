import { Text } from "@/components/primitives";
import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { View, Pressable, StyleSheet } from "react-native";

type Props = {
  topics: string[];
  selected: string | null;
  onChange: (selected: string | null) => void;
};

const TopicSelector = ({ topics, selected, onChange }: Props) => {
  const { colors } = useAppColors();
  const styles = createStyles(colors);

  return (
    <>
      <Text size="lg">Wat zit je mee?</Text>
      <View style={styles.chips}>
        {topics.map((topic) => {
          const isSelected = selected === topic;
          return (
            <Pressable
              key={topic}
              // tapping the chosen chip again clears the choice
              onPress={() => onChange(isSelected ? null : topic)}
              accessibilityRole="radio"
              accessibilityState={{ selected: isSelected }}
              style={[styles.chip, isSelected && styles.chipSelected]}
            >
              <Text
                size="md"
                weight={isSelected ? "bold" : "normal"}
                color={isSelected ? colors.surface : colors.ink}
              >
                {topic}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </>
  );
};

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    sectionTitle: {
      fontSize: 22,
      color: colors.ink,
    },
    chips: {
      flexDirection: "row",
      flexWrap: "wrap",
      marginTop: spacing.xs,
      marginRight: -spacing.sm,
    },
    chip: {
      borderWidth: 1,
      borderColor: colors.line,
      backgroundColor: colors.surface,
      borderRadius: 999,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      marginRight: spacing.sm,
      marginBottom: spacing.sm,
    },
    chipSelected: {
      backgroundColor: colors.primary,
      borderColor: colors.muted,
    },
  });
}

export default TopicSelector;
