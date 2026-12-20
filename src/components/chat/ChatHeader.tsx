import { Pressable, StyleSheet, Text, View } from "react-native";
import { StyledButton } from "../StyledButton";
import { color } from "@/theme/colors";
import { spacing } from "@/theme/spacing";

interface ChatHeaderProps {
  isPsychologist: boolean;
  onBack: () => void;
  onOpenCrisis: () => void;
  participantName: string | null;
}

export function ChatHeader({
  isPsychologist,
  onBack,
  onOpenCrisis,
  participantName,
}: ChatHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.topRow}>
        <Pressable onPress={onBack} accessibilityRole="button">
          <Text style={styles.back}>Terug</Text>
        </Pressable>

        {!isPsychologist && (
          <StyledButton
            label="Crisishulp"
            onPress={onOpenCrisis}
            backgroundColor={color.crisisSoft}
            textColor={color.crisis}
            accessibilityLabel="Open crisishulp"
          />
        )}
      </View>

      <Text style={styles.title}>
        {participantName ??
          (isPsychologist ? "Bezoeker" : "Wachten op psycholoog")}
      </Text>
      <Text style={styles.subtitle}>
        {isPsychologist
          ? "Je chat als psycholoog."
          : "Je gebruikt je anonieme nickname."}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: color.line,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.sm,
  },
  back: { color: color.ink, marginBottom: spacing.sm },
  title: { color: color.ink, fontSize: 22, fontWeight: "600" },
  subtitle: { color: color.muted, marginTop: spacing.xs },
});
