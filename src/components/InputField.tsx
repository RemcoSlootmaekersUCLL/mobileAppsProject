import {
  StyleProp,
  StyleSheet,
  TextInput,
  TextStyle,
  type KeyboardTypeOptions,
} from "react-native";
import { Text } from "@/components/primitives/Text";
import { spacing } from "@/theme/spacing";
import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";

interface InputFieldProps {
  label?: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  secureTextEntry?: boolean;
  testID?: string;
  multiline?: boolean;
  maxLength?: number;
  editable?: boolean;
  accessibilityLabel?: string;
  inputStyle?: StyleProp<TextStyle>;
}

export default function InputField({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = "default",
  autoCapitalize = "sentences",
  secureTextEntry = false,
  testID,
  accessibilityLabel,
  maxLength,
  multiline,
  inputStyle,
  editable,
}: InputFieldProps) {
  const { colors } = useAppColors();
  const styles = createStyles(colors);

  return (
    <>
      {label && (
        <Text size="sm" weight="medium" color={colors.ink}>
          {label}
        </Text>
      )}

      <TextInput
        accessibilityLabel={accessibilityLabel ?? label ?? placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        secureTextEntry={secureTextEntry}
        multiline={multiline}
        maxLength={maxLength}
        editable={editable}
        style={[styles.input, inputStyle]}
        testID={testID}
      />
    </>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    input: {
      minHeight: 48,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 10,
      backgroundColor: colors.surface,
      color: colors.ink,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      fontSize: 16,
    },
  });
}
