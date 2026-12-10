import { Alert, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCallback, useEffect, useState } from "react";
import Header from "@/components/Header";
import ApplicationOverview from "@/components/admin/ApplicationOverview";
import {
  listPendingApplications,
  reviewApplication,
} from "@/services/adminApplicationsService";
import type { ApplicationDecision, PsychologistApplication } from "@/types";
import { useAuthStore } from "@/state/useAuthStore";
import { Redirect } from "expo-router";

const colors = {
  mist: "#EDF1F3",
  ink: "#1B2A35",
  inkSoft: "#52626E",
  lake: "#2E6770",
  line: "#C9D4D9",
  white: "#FFFFFF",
  alert: "#A8433B",
  alertTint: "#F6E4E1",
};

export default function AdminApplicationPage() {
  const role = useAuthStore((state) => state.user?.role);

  if (role !== "admin") {
    return <Redirect href={"/"} />;
  }

  return <AdminApplicationsContent />;
}

function AdminApplicationsContent() {
  const [applications, setApplications] = useState<PsychologistApplication[]>(
    [],
  );
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<ApplicationDecision | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setError(null);
    setLoading(true);

    try {
      setApplications(await listPendingApplications());
    } catch {
      setError("Aanvragen konden niet worden geladen. Controleer je toegang.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  function confirmDecision(
    application: PsychologistApplication,
    decision: ApplicationDecision["decision"],
  ) {
    const approving = decision === "approve";

    Alert.alert(
      approving ? "Aanvraag goedkeuren?" : "Aanvraag weigeren?",
      `${application.first_name} ${application.last_name} — ${application.registration_number}`,
      [
        { text: "Annuleren", style: "cancel" },
        {
          text: approving ? "Goedkeuren" : "Weigeren",
          style: approving ? "default" : "destructive",
          onPress: () => void decide(application, decision),
        },
      ],
    );
  }

  async function decide(
    application: PsychologistApplication,
    decision: ApplicationDecision["decision"],
  ) {
    const request: ApplicationDecision = {
      psychologistId: application.user_id,
      decision,
    };

    setError(null);
    setBusy(request);

    try {
      await reviewApplication(request.psychologistId, request.decision);
      setApplications((current) =>
        current.filter((item) => item.user_id !== request.psychologistId),
      );
    } catch {
      setError("Kon beslissing niet opslaan. Probeer het opnieuw.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Header />

        <ApplicationOverview
          applications={applications}
          loading={loading}
          error={error}
          busy={busy}
          onRefresh={() => void refresh()}
          onReview={confirmDecision}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.mist },
  content: { padding: 22, paddingTop: 16, paddingBottom: 28, gap: 16 },
});
