import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { Text, Pressable, StyleSheet, View } from "react-native";

type Props = {
  nickname: string;
  onNewNickname: () => void;
};

const HomeIntro = ({ nickname, onNewNickname }: Props) => {
  const { colors } = useAppColors();
  const styles = createStyles(colors);

  return (
    <>
      <Text style={styles.headline}>
        Zeg het luidop tegen iemand die luistert.
      </Text>
      <Text style={styles.lede}>
        Heb een eerste gesprek met een psycholoog, zonder je naam te moeten
        vermelden.
      </Text>

      <View style={styles.nickPanel}>
        <Text style={styles.nickLabel}>Jij bent</Text>
        <Text style={styles.nickName} accessibilityRole="header">
          {nickname}
        </Text>
        <Pressable
          onPress={onNewNickname}
          accessibilityRole="button"
          accessibilityLabel="Kies een andere naam"
          style={({ pressed }) => [
            styles.nickButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.nickButtonText}>Ik wil een nieuwe naam</Text>
        </Pressable>
      </View>
    </>
  );
};

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    pressed: { opacity: 0.75 },
    headline: {
      fontSize: 34,
      lineHeight: 40,
      color: colors.ink,
    },
    lede: {
      fontSize: 16,
      lineHeight: 23,
      color: colors.muted,
      marginTop: spacing.sm,
      maxWidth: 340,
    },

    nickPanel: {
      backgroundColor: colors.primarySoft,
      borderRadius: 22,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.md,
      marginTop: spacing.lg,
    },
    nickLabel: { fontSize: 14, color: colors.muted },
    nickName: {
      fontFamily: "serif",
      fontSize: 30,
      color: colors.ink,
      marginTop: spacing.xs,
    },
    nickButton: {
      alignSelf: "flex-start",
      marginTop: spacing.xs,
      paddingVertical: spacing.xs,
    },
    nickButtonText: {
      fontSize: 15,
      color: colors.muted,
      fontWeight: "600",
      textDecorationLine: "underline",
    },
  });
}

export default HomeIntro;
