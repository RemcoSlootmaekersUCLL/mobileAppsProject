import Expectations from "@/components/aboutPage/Expectations";
import FivePillars from "@/components/aboutPage/FivePillars";
import Header from "@/components/Header";
import { color } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { Link } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const AboutPage = () => {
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
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: color.canvas },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
  },
  section: { marginTop: spacing.xl },
  sectionBreak: {
    height: 1,
    backgroundColor: color.line,
  },
  link: {
    color: color.muted,
    textDecorationLine: "underline",
    marginTop: spacing.xs,
  },
});

export default AboutPage;
