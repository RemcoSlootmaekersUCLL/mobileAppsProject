import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";
import { Text as RNText, StyleSheet } from "react-native";

interface TextProps {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  weight?: "normal" | "medium" | "bold";
  color?: string;
  align?: "left" | "center" | "right";
  numberOfLines?: number;
}

export function Text({
  children,
  size = "md",
  weight = "normal",
  color,
  align = "left",
  numberOfLines,
}: TextProps) {
  const { colors } = useAppColors();
  const styles = createStyles(colors);

  return (
    <RNText
      style={[
        styles[size],
        styles[weight],
        {
          textAlign: align,
          color: color ?? colors.ink,
        },
      ]}
      numberOfLines={numberOfLines}
    >
      {children}
    </RNText>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    sm: { fontSize: 12, lineHeight: 16 },
    md: { fontSize: 14, lineHeight: 20 },
    lg: { fontSize: 16, lineHeight: 24 },
    xl: { fontSize: 20, lineHeight: 28 },
    normal: { fontWeight: "400" },
    medium: { fontWeight: "500" },
    bold: { fontWeight: "700" },
  });
}
