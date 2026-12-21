import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import RegistrationIntro from "@/components/register/RegistrationIntro";
import PendingApplicationNotice from "@/components/register/PendingApplicationNotice";
import { registerPsychologist } from "@/services";

import type { PsychologistRegistration } from "@/types/PsychologistRegistration";
import Header from "@/components/Header";
import PsychologistRegistrationForm from "@/components/register/PsychologistRegisterForm";
import { spacing } from "@/theme/spacing";
import { useAppColors } from "@/hooks/useAppColors";

const initialForm: PsychologistRegistration = {
  firstName: "",
  lastName: "",
  email: "",
  registrationNumber: "",
  password: "",
};

export default function RegisterPage() {
  const [form, setForm] = useState(initialForm);
  const [passwordConfirmation, setPasswordConfirmation] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { colors } = useAppColors();

  function updateField(field: keyof PsychologistRegistration, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(registration: PsychologistRegistration) {
    setSubmitting(true);
    try {
      await registerPsychologist(registration);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.canvas }]}
      edges={["top"]}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Header />
        {submitted ? (
          <PendingApplicationNotice />
        ) : (
          <>
            <RegistrationIntro />

            <PsychologistRegistrationForm
              form={form}
              passwordConfirmation={passwordConfirmation}
              submitting={submitting}
              onFieldChange={updateField}
              onPasswordConfirmationChange={setPasswordConfirmation}
              onSubmit={handleSubmit}
            />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    gap: 16,
  },
});
