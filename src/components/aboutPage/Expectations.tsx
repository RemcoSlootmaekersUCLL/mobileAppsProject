import { StyleSheet, View, Text, Platform } from "react-native";

const serif = Platform.select({
  ios: "Georgia",
  android: "serif",
  default: "serif",
});

const EXPECTATIONS = [
  "Een kort eerste gesprek",
  "Geen diagnose of behandeling",
  "Je deelt alleen wat jij wilt",
  "Je kunt altijd stoppen",
  "Dit is geen noodhulp",
];

const Expectations = () => {
  return (
    <View>
      <Text style={styles.title}>1. Je verwachtingen</Text>
      <View style={styles.list}>
        {EXPECTATIONS.map((i) => (
          <View key={i} style={styles.item}>
            <Text style={styles.itemTitle}>{i}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontFamily: serif, fontSize: 22, color: "#1B2A35" },
  list: { marginTop: 8 },

  item: { paddingVertical: 18 },
  divider: { borderTopWidth: 1, borderTopColor: "#C9D4D9" },

  itemTitle: {
    fontFamily: serif,
    fontSize: 18,
    lineHeight: 24,
    color: "#1B2A35",
  },
});

export default Expectations;
