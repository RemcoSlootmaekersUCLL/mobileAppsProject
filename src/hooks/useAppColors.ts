import { useThemeStore } from "@/state/useThemeStore";
import { darkColors, lightColors } from "@/theme/colors";
import { useColorScheme } from "react-native";

export function useAppColors() {
  const preference = useThemeStore((state) => state.preference);
  const systemMode = useColorScheme();

  const resolvedMode =
    preference === "system"
      ? systemMode === "dark"
        ? "dark"
        : "light"
      : preference;

  return {
    mode: resolvedMode,
    colors: resolvedMode === "dark" ? darkColors : lightColors,
  };
}
