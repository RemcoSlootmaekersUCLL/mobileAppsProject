import { Pressable, StyleSheet, Text, View } from "react-native";
import { StyledButton } from "../StyledButton";
import { spacing } from "@/theme/spacing";
import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";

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
  const { colors } = useAppColors();
  const styles = createStyles(colors);

  return (
    <View style={styles.header}>
      <View style={styles.topRow}>
        <Pressable onPress={onBack} accessibilityRole="button">
          <Text style={styles.back}>Terug</Text>
        </Pressable>

        <StyledButton
          label="Crisishulp"
          onPress={onOpenCrisis}
          backgroundColor={colors.crisisSoft}
          textColor={colors.crisis}
          accessibilityLabel="Open crisishulp"
        />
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

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    header: {
      padding: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.line,
    },
    topRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: spacing.sm,
    },
    back: { color: colors.ink, marginBottom: spacing.sm },
    title: { color: colors.ink, fontSize: 22, fontWeight: "600" },
    subtitle: { color: colors.muted, marginTop: spacing.xs },
  });
}
