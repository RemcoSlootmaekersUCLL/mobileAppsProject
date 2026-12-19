import TopicSelector from "@/components/HomePage/TopicSelector";
import CrisisModal from "@/components/CrisisModal";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyledButton } from "@/components/StyledButton";
import Header from "@/components/Header";
import HomeIntro from "@/components/HomePage/HomeIntro";
import ExtraHomeInfo from "@/components/HomePage/ExtraHomeInfo";
import { useOnline } from "@/hooks/useOnline";
import { createGuestConversation, saveGuestAccess } from "@/services";
import { router } from "expo-router";
import { useAuthStore } from "@/state/useAuthStore";
import PsychologistDashboard from "@/components/psychologist/PsychologistDashboard";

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

const color = {
  mist: "#EDF1F3", // screen background
  ink: "#1B2A35", // text
  inkSoft: "#52626E", // secondary text
  lake: "#2E6770", // primary action
  lakeTint: "#D3E4E2", // selected chips, nickname panel
  line: "#C9D4D9", // hairlines
  white: "#FFFFFF",
  alert: "#A8433B", // crisis, used only for crisis
  alertTint: "#F6E4E1",
};

const TOPICS = [
  "Stress",
  "Angst",
  "Eenzaamheid",
  "Schooldruk",
  "Slaap",
  "Relaties",
  "Je niet in je vel voelen",
  "Overig",
];

const pick = <T,>(list: T[]): T =>
  list[Math.floor(Math.random() * list.length)];
const makeNickname = () => `${pick(ADJECTIVES)} ${pick(ANIMALS)}`;

type Props = {
  psychologistsOnline?: number;
};

export default function HomeScreen(props: Props) {
  const role = useAuthStore((state) => state.user?.role);
  if (role === "psychologist") {
    return <PsychologistDashboard />;
  }

  return <VisitorHomeScreen {...props} />;
}

function VisitorHomeScreen({ psychologistsOnline = 0 }: Props) {
  const [nickname, setNickname] = useState("");
  const [crisisOpen, setCrisisOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [starting, setStarting] = useState<boolean>(false);
  const [startError, setStartError] = useState<string | null>(null);

  useEffect(() => {
    setNickname(makeNickname());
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

    let stage = "create-conversation";

    try {
      const conversation = await createGuestConversation({
        nickname,
        topic: selectedTopic,
      });

      stage = "save-guest-access";
      await saveGuestAccess(conversation);

      stage = "navigate-to-chat";
      router.push({
        pathname: "/chat",
        params: { conversationId: conversation.conversationId },
      });
    } catch (error) {
      console.error(`Conversation startup failed at ${stage}`, error);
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
        <View style={{ marginTop: 12 }}>
          <TopicSelector
            topics={TOPICS}
            selected={selectedTopic}
            onChange={setSelectedTopic}
          />
        </View>

        {startError && (
          <Text style={[styles.error, { marginBottom: 10 }]}>{startError}</Text>
        )}
        {/* Main action */}
        <StyledButton
          label={online === false ? "Je bent offline" : "Start een gesprek"}
          disabled={online != true}
          onPress={startConversation}
          backgroundColor={color.lake}
          textColor={color.white}
        />
        <Text style={styles.availability}>{availability}</Text>

        <ExtraHomeInfo />
      </ScrollView>

      <View style={styles.crisisBar}>
        <StyledButton
          label="Ik heb dringend hulp nodig"
          backgroundColor="#F6E4E1"
          textColor="#A8433B"
          onPress={() => setCrisisOpen(true)}
        />
      </View>
      <CrisisModal visible={crisisOpen} onClose={() => setCrisisOpen(false)} />
    </SafeAreaView>
  );
}

// Styling
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: color.mist },
  content: { paddingHorizontal: 22, paddingTop: 12, paddingBottom: 20 },
  pressed: { opacity: 0.75 },

  cta: {
    backgroundColor: color.lake,
    borderRadius: 14,
    paddingVertical: 17,
    alignItems: "center",
    marginTop: 18,
  },
  ctaText: { color: color.white, fontSize: 17, fontWeight: "600" },
  availability: {
    fontSize: 14,
    color: color.inkSoft,
    textAlign: "center",
    marginTop: 12,
  },

  crisisBar: {
    paddingHorizontal: 22,
    paddingVertical: 12,
    backgroundColor: "#EDF1F3",
    borderTopWidth: 1,
    borderTopColor: "#C9D4D9",
  },
  error: {
    backgroundColor: color.alertTint,
    borderRadius: 10,
    padding: 12,
  },
});
