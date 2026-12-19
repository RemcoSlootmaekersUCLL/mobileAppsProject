import { Pressable, StyleSheet, Text, View } from "react-native";

interface ChatHeaderProps {
  isPsychologist: boolean;
  onBack: () => void;
  participantName: string | null;
}

export function ChatHeader({
  isPsychologist,
  onBack,
  participantName,
}: ChatHeaderProps) {
  return (
    <View style={styles.header}>
      <Pressable onPress={onBack} accessibilityRole="button">
        <Text style={styles.back}>Terug</Text>
      </Pressable>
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
  back: { color: "#2E6770", marginBottom: 8 },
  title: { color: "#1B2A35", fontSize: 22, fontWeight: "600" },
  subtitle: { color: "#52626E", marginTop: 4 },
});
