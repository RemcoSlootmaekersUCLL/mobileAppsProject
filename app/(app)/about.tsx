import Expectations from "@/components/aboutPage/Expectations";
import FivePillars from "@/components/aboutPage/FivePillars";
import Header from "@/components/Header";
import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { Link } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AboutPage() {
  const { colors } = useAppColors();
  const styles = createStyles(colors);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Header />
        <View style={styles.section}>
          <Expectations />
        </View>

        <View style={styles.sectionBreak} />

        <View style={[styles.section, { marginTop: spacing.lg }]}>
          <FivePillars />
        </View>

        <Link
          href={"https://www.compsy.be/nl_BE/le-code-de-deontologie"}
          target="_blank"
          style={styles.link}
        >
          Meer informatie op de website van de Psychologencommissie.
        </Link>
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.canvas },
    content: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
      paddingBottom: spacing.md,
    },
    section: { marginTop: spacing.xl },
    sectionBreak: {
      height: 1,
      backgroundColor: colors.line,
    },
    link: {
      color: colors.muted,
      textDecorationLine: "underline",
      marginTop: spacing.xs,
    },
  });
}
