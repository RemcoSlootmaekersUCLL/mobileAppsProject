import { color } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { Text, Pressable, StyleSheet, View } from "react-native";

type Props = {
  nickname: string;
  onNewNickname: () => void;
};

const HomeIntro = ({ nickname, onNewNickname }: Props) => {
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

const styles = StyleSheet.create({
  pressed: { opacity: 0.75 },
  headline: {
    fontSize: 34,
    lineHeight: 40,
    color: color.ink,
  },
  lede: {
    fontSize: 16,
    lineHeight: 23,
    color: color.muted,
    marginTop: spacing.sm,
    maxWidth: 340,
  },

  nickPanel: {
    backgroundColor: color.primarySoft,
    borderRadius: 22,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    marginTop: spacing.lg,
  },
  nickLabel: { fontSize: 14, color: color.muted },
  nickName: {
    fontFamily: "serif",
    fontSize: 30,
    color: color.ink,
    marginTop: spacing.xs,
  },
  nickButton: {
    alignSelf: "flex-start",
    marginTop: spacing.xs,
    paddingVertical: spacing.xs,
  },
  nickButtonText: {
    fontSize: 15,
    color: color.muted,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});

export default HomeIntro;
