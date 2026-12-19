import {
  StyleProp,
  StyleSheet,
  TextInput,
  TextStyle,
  type KeyboardTypeOptions,
} from "react-native";
import { Text } from "@/components/primitives/Text";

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
  return (
    <>
      {label && (
        <Text size="sm" weight="medium" color="#1B2A35">
          {label}
        </Text>
      )}

      <TextInput
        accessibilityLabel={accessibilityLabel ?? label ?? placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#71808A"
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

const styles = StyleSheet.create({
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: "#C9D4D9",
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    color: "#1B2A35",
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
});
