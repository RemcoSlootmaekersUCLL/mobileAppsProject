import { Pressable, StyleSheet } from "react-native";
import { Spinner } from "./primitives/Spinner";
import { Text } from "./primitives/Text";
import { ReactNode } from "react";
import { spacing } from "@/theme/spacing";
import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";

interface StyledButtonProps {
  label: ReactNode;
  onPress: () => void;
  variant?: "primary" | "secondary";
  backgroundColor?: string;
  textColor?: string;
  isLoading?: boolean;
  testID?: string;
  disabled?: boolean;
  accessibilityLabel?: string;
}

export function StyledButton({
  label,
  onPress,
  variant = "primary",
  backgroundColor,
  textColor,
  isLoading = false,
  testID,
  disabled = false,
  accessibilityLabel,
}: StyledButtonProps) {
  const isDisabled = disabled || isLoading;
  const { colors } = useAppColors();
  const styles = createStyles(colors);

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        backgroundColor ? { backgroundColor } : null,
        pressed && styles.pressed,
        isLoading && styles.disabled,
        disabled && styles.disabled,
      ]}
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
    >
      {isLoading ? (
        <Spinner size="small" />
      ) : typeof label === "string" ? (
        <Text size="lg" weight="medium" color={textColor}>
          {label}
        </Text>
      ) : (
        label
      )}
    </Pressable>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    base: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.md,
      borderRadius: 14,
    },
    primary: {},
    secondary: {},
    pressed: { opacity: 0.85 },
    disabled: { backgroundColor: colors.disabled },
  });
}
