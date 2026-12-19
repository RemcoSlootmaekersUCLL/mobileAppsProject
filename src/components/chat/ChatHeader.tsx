import { Pressable, StyleSheet, Text, View } from "react-native";
import { StyledButton } from "../StyledButton";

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
            backgroundColor="#F6E4E1"
            textColor="#A8433B"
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
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#C9D4D9",
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  back: { color: "#2E6770", marginBottom: 8 },
  title: { color: "#1B2A35", fontSize: 22, fontWeight: "600" },
  subtitle: { color: "#52626E", marginTop: 4 },
});
