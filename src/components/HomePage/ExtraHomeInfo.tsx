import { color } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { Text, View, StyleSheet } from "react-native";

const RETENTION_DAYS = 7; // retention policy

// More serious moments can lead to these being necessary
const STEPS = [
  {
    title: "Kies een onderwerp",
    body: "Kies wat past, of laat het open. Niets is verplicht.",
  },
  {
    title: "Krijg een match",
    body: "Een officiële psycholoog zal aan je worden toegewezen.",
  },
  {
    title: "Praat via berichten",
    body: "Zeg zo veel of zo weinig als je maar wilt. Je kan stoppen wanneer je wil.",
  },
];

// Anonymous texting
const PRIVACY = [
  "Geen e-mail of telefoonnummer",
  "Een willekeurige bijnaam die je kan veranderen",
  `Berichten worden automatisch verwijderd na ${RETENTION_DAYS} dagen`,
];

const ExtraHomeInfo = () => {
  return (
    <>
      {/* How it works */}
      <Text style={styles.sectionTitle}>Hoe het werkt</Text>
      <View>
        {STEPS.map((step, i) => (
          <View key={step.title} style={styles.step}>
            <View style={styles.stepRail}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{i + 1}</Text>
              </View>
              {i < STEPS.length - 1 && <View style={styles.stepLine} />}
            </View>
            <View style={styles.stepBody}>
              <Text style={styles.stepTitle}>{step.title}</Text>
              <Text style={styles.stepText}>{step.body}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Privacy */}
      <Text style={styles.sectionTitle}>Jouw privacy</Text>
      <View style={styles.privacyList}>
        {PRIVACY.map((line) => (
          <Text key={line} style={styles.privacyItem}>
            {line}
          </Text>
        ))}
      </View>
      <Text style={styles.footnote}>
        Dit is een eerste gesprek, geen therapie. Als je verder wil gaan, kun je
        de contactgegevens vragen van je gesprekspartner.
      </Text>
    </>
  );
};

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 22,
    color: color.ink,
    marginTop: spacing.lg,
  },
  step: { flexDirection: "row" },
  stepRail: { alignItems: "center", width: 36 },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: color.muted,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.md,
  },
  stepNumberText: { fontSize: 14, fontWeight: "600", color: color.ink },
  stepLine: {
    flex: 1,
    width: 1.5,
    backgroundColor: color.line,
    marginTop: spacing.xs,
  },
  stepBody: {
    flex: 1,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    paddingLeft: spacing.sm,
  },
  stepTitle: { fontSize: 16, fontWeight: "600", color: color.ink },
  stepText: {
    fontSize: 15,
    lineHeight: 21,
    color: color.muted,
    marginTop: spacing.xs,
  },

  privacyList: { marginTop: spacing.sm },
  privacyItem: {
    fontSize: 15,
    color: color.ink,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: color.line,
  },
  footnote: {
    fontSize: 14,
    lineHeight: 20,
    color: color.muted,
    marginTop: spacing.md,
  },
});
export default ExtraHomeInfo;
