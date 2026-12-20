import { Text } from "@/components/primitives";
import { color } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { View, Pressable, StyleSheet } from "react-native";

type Props = {
  topics: string[];
  selected: string | null;
  onChange: (selected: string | null) => void;
};

const TopicSelector = ({ topics, selected, onChange }: Props) => {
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
                color={isSelected ? color.surface : color.ink}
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

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 22,
    color: color.ink,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: spacing.xs,
    marginRight: -spacing.sm,
  },
  chip: {
    borderWidth: 1,
    borderColor: color.line,
    backgroundColor: color.surface,
    borderRadius: 999,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  chipSelected: { backgroundColor: color.primary, borderColor: color.muted },
});

export default TopicSelector;
