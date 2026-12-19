import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import InputField from "@/components/InputField";
import { StyledButton } from "@/components/StyledButton";

interface ChatComposerProps {
  draft: string;
  onDraftChange: (value: string) => void;
  onSend: () => void;
  sending: boolean;
  canSend: boolean;
}

export function ChatComposer({
  draft,
  onDraftChange,
  onSend,
  sending,
  canSend,
}: ChatComposerProps) {
  return (
    <View style={styles.composer}>
      <InputField
        value={draft}
        onChangeText={onDraftChange}
        placeholder="Typ een bericht..."
        accessibilityLabel="Bericht"
        multiline
        maxLength={4000}
        editable={!sending && canSend}
        inputStyle={styles.input}
      />
      <StyledButton
        label={<Ionicons name="send" size={18} color="#FFFFFF" />}
        onPress={onSend}
        backgroundColor="#2E6770"
        isLoading={sending}
        disabled={!draft.trim() || !canSend}
        accessibilityLabel="Verstuur bericht"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  composer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: "#C9D4D9",
  },
  input: {
    flex: 1,
    maxHeight: 120,
  },
});
