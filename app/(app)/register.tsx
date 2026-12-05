import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text } from "@/components/primitives/Text";
import { StyledButton } from "@/components/StyledButton";
import RegistrationIntro from "@/components/auth/RegistrationIntro";
import PendingApplicationNotice from "@/components/auth/PendingApplicationNotice";
import { registerPsychologist } from "@/services/registerPsychologistService";

import type { PsychologistRegistration } from "@/types/PsychologistRegistration";
import RegistrationTextField from "@/components/auth/RegistrationTextField";
import Header from "@/components/Header";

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
  const [error, setError] = useState<string | null>(null);

  function updateField(field: keyof PsychologistRegistration, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit() {
    setError(null);

    if (
      !form.firstName.trim() ||
      !form.lastName.trim() ||
      !form.email.trim() ||
      !form.registrationNumber.trim() ||
      !form.password ||
      !passwordConfirmation
    ) {
      setError("Vul alle velden in.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Vul een geldig e-mailadres in.");
      return;
    }

    if (form.password.length < 8) {
      setError("Je wachtwoord moet minstens 8 tekens bevatten.");
      return;
    }

    if (form.password !== passwordConfirmation) {
      setError("De wachtwoorden komen niet overeen.");
      return;
    }

    setSubmitting(true);
    try {
      await registerPsychologist({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim().toLowerCase(),
        registrationNumber: form.registrationNumber.trim(),
        password: form.password,
      });
      setSubmitted(true);
    } catch {
      setError("Registreren is niet gelukt. Probeer het opnieuw.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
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

            <View style={styles.formCard}>
              <Text size="lg" weight="bold" color="#1B2A35">
                Gegevens
              </Text>

              <RegistrationTextField
                label="Voornaam"
                value={form.firstName}
                onChangeText={(text) => updateField("firstName", text)}
                placeholder="Voornaam"
                testID="registration-firstName"
              />
              <RegistrationTextField
                label="Achternaam"
                value={form.lastName}
                onChangeText={(text) => updateField("lastName", text)}
                placeholder="Achternaam"
                testID="registration-lastName"
              />
              <RegistrationTextField
                label="E-mailadres"
                value={form.email}
                onChangeText={(text) => updateField("email", text)}
                placeholder="Jouw email"
                keyboardType="email-address"
                autoCapitalize="none"
                testID="registration-email"
              />
              <RegistrationTextField
                label="Inschrijvingsnummer bij de Psychologencommissie"
                value={form.registrationNumber}
                onChangeText={(text) => updateField("registrationNumber", text)}
                placeholder="Registratienummer"
                testID="registration-number"
              />
              <RegistrationTextField
                label="Wachtwoord"
                value={form.password}
                onChangeText={(text) => updateField("password", text)}
                secureTextEntry
                autoCapitalize="none"
                placeholder="Wachtwoord"
                testID="registration-password"
              />
              <RegistrationTextField
                label="Bevestig wachtwoord"
                value={passwordConfirmation}
                onChangeText={setPasswordConfirmation}
                secureTextEntry
                autoCapitalize="none"
                placeholder="Bevestig je wachtwoord"
                testID="registration-password-confirmation"
              />
            </View>

            {error ? (
              <View accessibilityRole="alert" style={styles.error}>
                <Text size="sm" color="#A8433B">
                  {error}
                </Text>
              </View>
            ) : null}

            <StyledButton
              label="Aanvraag indienen"
              onPress={handleSubmit}
              isLoading={submitting}
              backgroundColor="#2E6770"
              textColor="#FFFFFF"
              testID="registration-submit"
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
    backgroundColor: "#EDF1F3",
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 16,
    paddingBottom: 28,
    gap: 16,
  },
  error: {
    borderRadius: 10,
    backgroundColor: "#F6E4E1",
    padding: 12,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#C9D4D9",
    borderWidth: 1,
    borderRadius: 16,
    padding: 18,
    gap: 12,
  },
});
