import { useEffect, useRef, useState } from "react";
import { Text } from "./primitives"; // adjust to your path
import {
  Animated,
  Easing,
  Linking,
  Modal,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { color } from "@/theme/colors";
import { spacing } from "@/theme/spacing";

const CRISIS_LINES = [
  {
    name: "Zelfmoordlijn",
    number: "1813",
    note: "Gratis, als je aan zelfdoding denkt",
  },
  {
    name: "Tele-Onthaal",
    number: "106",
    note: "Gratis, iemand om mee te praten",
  },
  {
    name: "Hulpdiensten",
    number: "112",
    note: "Als jij of iemand anders in gevaar is",
  },
];

type Props = {
  visible: boolean;
  onClose: () => void;
};

const CrisisModal = ({ visible, onClose }: Props) => {
  const { height } = useWindowDimensions();
  const [mounted, setMounted] = useState(visible);
  const hasOpened = useRef(false);
  const backdropOpacity = useRef(new Animated.Value(0)).current;
  const sheetTranslateY = useRef(new Animated.Value(height)).current;

  useEffect(() => {
    let animation: Animated.CompositeAnimation | undefined;
    let frame: number | undefined;

    if (visible) {
      hasOpened.current = true;
      setMounted(true);
      backdropOpacity.setValue(0);
      sheetTranslateY.setValue(height);

      // Start after the Modal has mounted.
      frame = requestAnimationFrame(() => {
        animation = Animated.parallel([
          Animated.timing(backdropOpacity, {
            toValue: 1,
            duration: 220,
            useNativeDriver: true,
          }),
          Animated.timing(sheetTranslateY, {
            toValue: 0,
            duration: 400,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
        ]);
        animation.start();
      });
    } else {
      if (!hasOpened.current) return;

      animation = Animated.parallel([
        Animated.timing(backdropOpacity, {
          toValue: 0,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.timing(sheetTranslateY, {
          toValue: height,
          duration: 300,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
      ]);
      animation.start(({ finished }) => {
        if (finished) setMounted(false);
      });
    }

    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      animation?.stop();
    };
  }, [visible, height, backdropOpacity, sheetTranslateY]);

  return (
    <Modal
      visible={mounted}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Animated.View
          pointerEvents="box-none"
          style={[styles.backdrop, { opacity: backdropOpacity }]}
        >
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        </Animated.View>

        <Animated.View
          style={[
            styles.sheet,
            { transform: [{ translateY: sheetTranslateY }] },
          ]}
        >
          <View style={styles.sheetHeader}>
            <Text size="xl" weight="bold">
              Je hoeft niet te wachten op een gesprek.
            </Text>
            <Text size="md">Deze nummers zijn gratis. Klik om te bellen.</Text>
          </View>

          {CRISIS_LINES.map((line) => (
            <Pressable
              key={line.number}
              onPress={() => Linking.openURL(`tel:${line.number}`)}
              accessibilityRole="button"
              accessibilityLabel={`Bel ${line.name} op ${line.number}`}
              style={({ pressed }) => [
                styles.lineRow,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.lineInfo}>
                <Text size="lg" weight="bold">
                  {line.name}
                </Text>
                <Text size="sm">{line.note}</Text>
              </View>
              <Text size="xl" weight="bold">
                {line.number}
              </Text>
            </Pressable>
          ))}

          <Pressable
            onPress={onClose}
            accessibilityRole="button"
            style={styles.sheetClose}
          >
            <Text size="lg">Sluiten</Text>
          </Pressable>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  pressed: { opacity: 0.75 },
  sheet: {
    backgroundColor: color.canvas,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
  },
  sheetHeader: { marginBottom: spacing.md },
  lineRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: color.surface,
    borderRadius: 14,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  lineInfo: { flex: 1, paddingRight: spacing.md },
  sheetClose: {
    alignItems: "center",
    paddingVertical: spacing.md,
    marginTop: spacing.xs,
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: color.backdrop,
  },
});

export default CrisisModal;
