import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import InputField from "@/components/InputField";
import { StyledButton } from "@/components/StyledButton";
import { spacing } from "@/theme/spacing";
import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";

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
  const { colors } = useAppColors();
  const styles = createStyles(colors);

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
        label={<Ionicons name="send" size={15} color={colors.surface} />}
        onPress={onSend}
        backgroundColor={colors.primary}
        isLoading={sending}
        disabled={!draft.trim() || !canSend}
        accessibilityLabel="Verstuur bericht"
      />
    </View>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    composer: {
      flexDirection: "row",
      alignItems: "flex-end",
      gap: 8,
      padding: spacing.md,
      borderTopWidth: 1,
      borderTopColor: colors.line,
    },
    input: {
      flex: 1,
      maxHeight: 120,
    },
  });
}
