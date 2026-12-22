import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { User } from "@/types";
import { StyleSheet, View, Text } from "react-native";

interface ProfileInfoProps {
  user: User;
}

export function ProfileInfo({ user }: ProfileInfoProps) {
  const { colors } = useAppColors();
  const styles = createStyles(colors);

  const role =
    user.role === "admin"
      ? "Beheerder"
      : user.role === "psychologist"
        ? "Psycholoog"
        : "Geen rol toegewezen";

  return (
    <View style={styles.card}>
      <Text style={styles.name}>
        {user.name.trim() || "Naam niet ingesteld"}
      </Text>

      <View style={styles.detail}>
        <Text style={styles.label}>E-mailadres</Text>
        <Text style={styles.value} selectable>
          {user.email}
        </Text>
      </View>

      <View style={styles.detail}>
        <Text style={styles.label}>Accounttype</Text>
        <Text style={styles.value}>{role}</Text>
      </View>
    </View>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    card: {
      padding: spacing.md,
      marginVertical: spacing.md,
      backgroundColor: colors.surface,
      borderColor: colors.line,
      borderWidth: 1,
      borderRadius: 14,
      gap: 12,
    },
    name: {
      color: colors.ink,
      fontSize: 20,
      fontWeight: "700",
    },
    detail: {
      gap: 2,
    },
    label: {
      color: colors.muted,
      fontSize: 13,
    },
    value: {
      color: colors.ink,
      fontSize: 16,
    },
  });
}
