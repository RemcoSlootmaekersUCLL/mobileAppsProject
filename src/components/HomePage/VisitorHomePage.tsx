import { useOnline } from "@/hooks/useOnline";
import {
  createGuestConversation,
  getTopics,
  saveGuestAccess,
} from "@/services";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";
import Header from "../Header";
import HomeIntro from "./HomeIntro";
import TopicSelector from "./TopicSelector";
import { StyledButton } from "../StyledButton";
import ExtraHomeInfo from "./ExtraHomeInfo";
import CrisisModal from "../CrisisModal";
import { SafeAreaView } from "react-native-safe-area-context";
import { spacing } from "@/theme/spacing";
import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";
import { useChatStore } from "@/state/useChatStore";

const ADJECTIVES = [
  "Stille",
  "Lieve",
  "Voorzichtige",
  "Dappere",
  "Kalme",
  "Slimme",
  "Zachte",
  "Geduldige",
];

const ANIMALS = [
  "Reiger",
  "Vos",
  "Otter",
  "Zwaan",
  "Haas",
  "Uil",
  "Zeehond",
  "Konijn",
];

interface Props {
  psychologistsOnline?: number;
}

const pick = <T,>(list: T[]): T =>
  list[Math.floor(Math.random() * list.length)];
const makeNickname = () => `${pick(ADJECTIVES)} ${pick(ANIMALS)}`;

export default function VisitorHomeScreen({ psychologistsOnline = 0 }: Props) {
  const [nickname, setNickname] = useState("");
  const [crisisOpen, setCrisisOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [starting, setStarting] = useState<boolean>(false);
  const [startError, setStartError] = useState<string | null>(null);
  const [topics, setTopics] = useState<string[]>([]);
  const { colors } = useAppColors();
  const styles = createStyles(colors);

  useEffect(() => {
    setNickname(makeNickname());

    getTopics()
      .then(setTopics)
      .catch((err) => {
        console.log("Failed to load topics:", err);
      });
  }, []);

  const online = useOnline();

  async function startConversation() {
    if (!selectedTopic) {
      setStartError("Je hebt geen categorie geselecteerd.");
      return;
    }

    if (!nickname || starting) return;

    setStarting(true);
    setStartError(null);

    try {
      const conversation = await createGuestConversation({
        nickname,
        topic: selectedTopic,
      });

      await saveGuestAccess(conversation);

      useChatStore
        .getState()
        .setActiveConversationId(conversation.conversationId);

      router.push({
        pathname: "/chat",
        params: { conversationId: conversation.conversationId },
      });
    } catch (error) {
      setStartError(
        "Het gesprek kon niet gestart worden. Probeer het opnieuw.",
      );
    } finally {
      setStarting(false);
    }
  }

  const availability =
    psychologistsOnline > 0
      ? `${psychologistsOnline} ${psychologistsOnline === 1 ? "psycholoog is" : "psychologen zijn"} nu beschikbaar`
      : "Er is niemand beschikbaar op dit moment. Je zal in een wachtrij geplaatst worden en verwittigd worden als er iemand vrij is.";

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Header />
        <HomeIntro
          nickname={nickname}
          onNewNickname={() => setNickname(makeNickname())}
        />
        <View style={{ marginTop: spacing.md }}>
          <TopicSelector
            topics={topics}
            selected={selectedTopic}
            onChange={setSelectedTopic}
          />
        </View>

        {startError && (
          <Text style={[styles.error, { marginBottom: spacing.sm }]}>
            {startError}
          </Text>
        )}
        {/* Main action */}
        <StyledButton
          label={online === false ? "Je bent offline" : "Start een gesprek"}
          disabled={online != true}
          onPress={startConversation}
          backgroundColor={colors.primary}
          textColor={colors.surface}
        />
        <Text style={styles.availability}>{availability}</Text>

        <ExtraHomeInfo />
      </ScrollView>

      <View style={styles.crisisBar}>
        <StyledButton
          label="Ik heb dringend hulp nodig"
          backgroundColor={colors.crisisSoft}
          textColor={colors.crisis}
          onPress={() => setCrisisOpen(true)}
        />
      </View>
      <CrisisModal visible={crisisOpen} onClose={() => setCrisisOpen(false)} />
    </SafeAreaView>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.canvas },
    content: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
      paddingBottom: spacing.lg,
    },
    pressed: { opacity: 0.75 },

    cta: {
      backgroundColor: colors.canvas,
      borderRadius: 14,
      paddingVertical: spacing.md,
      alignItems: "center",
      marginTop: spacing.md,
    },
    ctaText: { color: colors.surface, fontSize: 17, fontWeight: "600" },
    availability: {
      fontSize: 14,
      color: colors.ink,
      textAlign: "center",
      marginTop: spacing.sm,
    },

    crisisBar: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      backgroundColor: colors.canvas,
      borderTopWidth: 1,
      borderTopColor: colors.line,
    },
    error: {
      backgroundColor: colors.alertSoft,
      borderRadius: 10,
      padding: spacing.md,
      color: colors.alert,
    },
  });
}
