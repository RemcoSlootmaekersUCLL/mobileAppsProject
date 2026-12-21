import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { spacing } from "@/theme/spacing";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";

const PILLARS = [
  {
    title: "Het beroepsgeheim",
    body: "De psycholoog die met je gekoppeld wordt, is verplicht alles wat je vertelt geheim te houden (artikel 458 van het Strafwetboek). Deze heeft wel de machtiging om iets door te vertellen als de wet dit verplicht, of als er toestemming gegeven is door de cliënt.",
  },
  {
    title: "Eerbiediging van de waardigheid en de rechten van de persoon",
    body: "De psycholoog die met je gekoppeld wordt, is verplicht je rechten te respecteren. Dit zijn: je vrijheid, autonomie, integriteit, waardigheid en privacy.",
  },
  {
    title: "De verantwoordelijkheid",
    body: "De psycholoog die met je gekoppeld wordt, is altijd verantwoordelijk voor de keuzes die hij of zij maakt en de adviezen die hij of zij verstrekt.",
  },
  {
    title: "De bekwaamheid",
    body: "De psycholoog die aan je gekoppeld wordt, dient zijn of haar deskundigheid zelf te evalueren en je door te verwijzen naar een andere psycholoog of, in context van dit platform, het gesprek te beëindigen wanneer hij of zij de limiet van zijn of haar kunnen bereikt.",
  },
  {
    title: "Integriteit en eerlijkheid",
    body: "De psycholoog die aan je gekoppeld wordt, neemt een onafhankelijke positie in. Dit wil niet zeggen dat de psycholoog zijn of haar persoonlijke belangen als prioritair mag beschouwen.",
  },
];

const FivePillars = () => {
  const [openPillars, setOpenPillars] = useState<string[]>([]);
  const { colors } = useAppColors();
  const styles = createStyles(colors);

  const togglePillar = (title: string) => {
    setOpenPillars((curr) =>
      curr.includes(title)
        ? curr.filter((pillarTitle) => pillarTitle !== title)
        : [...curr, title],
    );
  };

  return (
    <View>
      <Text style={styles.title}>2. Deontologische code: 5 pijlers</Text>

      <Text style={styles.intro}>
        Deze vijf regels uit de deontologische code gelden voor elke psycholoog
        op dit platform.
      </Text>

      <View style={styles.list}>
        {PILLARS.map((pillar, i) => {
          const isOpen = openPillars.includes(pillar.title);

          return (
            <View key={pillar.title} style={styles.row}>
              <View style={styles.rail}>
                <View style={styles.number}>
                  <Text style={styles.numberText}>{i + 1}</Text>
                </View>
              </View>

              <Pressable
                style={styles.body}
                onPress={() => togglePillar(pillar.title)}
                accessibilityRole="button"
                accessibilityState={{ expanded: isOpen }}
              >
                <View style={styles.pillarHeader}>
                  <Text style={styles.pillarTitle}>{pillar.title}</Text>
                  <Ionicons
                    name={isOpen ? "chevron-up" : "chevron-down"}
                    size={20}
                    color={colors.muted}
                  />
                </View>

                {isOpen && <Text style={styles.pillarText}>{pillar.body}</Text>}
              </Pressable>
            </View>
          );
        })}
      </View>
    </View>
  );
};

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    title: { fontSize: 22, color: colors.ink },
    intro: {
      fontSize: 15,
      lineHeight: spacing.md,
      color: colors.muted,
      marginTop: spacing.xs,
    },
    list: { marginTop: spacing.sm },

    row: { flexDirection: "row" },
    rail: { alignItems: "center", width: 36 },
    number: {
      width: 28,
      height: 28,
      borderRadius: 14,
      borderWidth: 1.5,
      borderColor: colors.muted,
      alignItems: "center",
      justifyContent: "center",
      marginTop: spacing.md,
    },
    numberText: { fontSize: 14, fontWeight: "600", color: colors.muted },
    line: {
      flex: 1,
      width: 1.5,
      backgroundColor: colors.line,
      marginTop: spacing.xs,
    },

    body: {
      flex: 1,
      paddingTop: spacing.md,
      paddingBottom: spacing.sm,
      paddingLeft: spacing.sm,
    },
    pillarTitle: { fontSize: 16, fontWeight: "600", color: colors.ink },
    pillarText: {
      fontSize: 15,
      lineHeight: spacing.lg,
      color: colors.muted,
      marginTop: spacing.xs,
    },
    pillarHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
    },
  });
}
export default FivePillars;
