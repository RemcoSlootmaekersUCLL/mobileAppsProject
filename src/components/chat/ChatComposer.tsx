import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import InputField from "@/components/InputField";
import { StyledButton } from "@/components/StyledButton";
import { color } from "@/theme/colors";
import { spacing } from "@/theme/spacing";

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
        label={<Ionicons name="send" size={15} color={color.surface} />}
        onPress={onSend}
        backgroundColor={color.primary}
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
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: color.line,
  },
  input: {
    flex: 1,
    maxHeight: 120,
  },
});
