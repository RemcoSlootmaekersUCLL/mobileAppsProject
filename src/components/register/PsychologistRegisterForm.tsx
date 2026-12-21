import { StyleSheet, View } from "react-native";
import { Text } from "@/components/primitives/Text";
import { StyledButton } from "@/components/StyledButton";
import InputField from "@/components/InputField";
import type { PsychologistRegistration } from "@/types/PsychologistRegistration";
import { useState } from "react";
import { spacing } from "@/theme/spacing";
import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";

interface Props {
  form: PsychologistRegistration;
  passwordConfirmation: string;
  submitting: boolean;
  onFieldChange: (field: keyof PsychologistRegistration, value: string) => void;
  onPasswordConfirmationChange: (value: string) => void;
  onSubmit: (registration: PsychologistRegistration) => Promise<void>;
}

export default function PsychologistRegistrationForm({
  form,
  passwordConfirmation,
  submitting,
  onFieldChange,
  onPasswordConfirmationChange,
  onSubmit,
}: Props) {
  const [error, setError] = useState<string | null>(null);
  const { colors } = useAppColors();
  const styles = createStyles(colors);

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

    const emailPattern: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email)) {
      setError("Vul een geldig e-mailadres in.");
      return;
    }

    const passwordPattern: RegExp =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[A-Za-z0-9\s]).{8,}$/;
    if (!passwordPattern.test(form.password)) {
      setError(
        "Je wachtwoord moet minstens 8 tekens bevatten, met minstens een hoofdletter, een kleine letter en een speciaal teken.",
      );
      return;
    }

    if (form.password !== passwordConfirmation) {
      setError("De wachtwoorden komen niet overeen.");
      return;
    }

    try {
      await onSubmit({
        ...form,
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim().toLowerCase(),
        registrationNumber: form.registrationNumber.trim(),
      });
    } catch {
      setError("Registreren mislukt. Probeer het opnieuw of contacteer ons.");
    }
  }

  return (
    <>
      <View style={styles.formCard}>
        <Text size="lg" weight="bold" color={colors.ink}>
          Gegevens
        </Text>

        <InputField
          label="Voornaam"
          value={form.firstName}
          onChangeText={(text) => onFieldChange("firstName", text)}
          placeholder="Voornaam"
          testID="registration-firstName"
        />
        <InputField
          label="Achternaam"
          value={form.lastName}
          onChangeText={(text) => onFieldChange("lastName", text)}
          placeholder="Achternaam"
          testID="registration-lastName"
        />
        <InputField
          label="E-mailadres"
          value={form.email}
          onChangeText={(text) => onFieldChange("email", text)}
          placeholder="Jouw email"
          keyboardType="email-address"
          autoCapitalize="none"
          testID="registration-email"
        />
        <InputField
          label="Inschrijvingsnummer bij de Psychologencommissie"
          value={form.registrationNumber}
          onChangeText={(text) => onFieldChange("registrationNumber", text)}
          placeholder="Registratienummer"
          testID="registration-number"
        />
        <InputField
          label="Wachtwoord"
          value={form.password}
          onChangeText={(text) => onFieldChange("password", text)}
          secureTextEntry
          autoCapitalize="none"
          placeholder="Wachtwoord"
          testID="registration-password"
        />
        <InputField
          label="Bevestig wachtwoord"
          value={passwordConfirmation}
          onChangeText={onPasswordConfirmationChange}
          secureTextEntry
          autoCapitalize="none"
          placeholder="Bevestig je wachtwoord"
          testID="registration-password-confirmation"
        />
      </View>

      {error ? (
        <View accessibilityRole="alert" style={styles.error}>
          <Text size="sm" color={colors.alert}>
            {error}
          </Text>
        </View>
      ) : null}

      <StyledButton
        label="Aanvraag indienen"
        onPress={handleSubmit}
        isLoading={submitting}
        backgroundColor={colors.primary}
        textColor={colors.surface}
        testID="registration-submit"
      />
    </>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    formCard: {
      backgroundColor: colors.surface,
      borderColor: colors.line,
      borderWidth: 1,
      borderRadius: 16,
      padding: spacing.md,
      gap: 12,
    },
    error: {
      borderRadius: 10,
      backgroundColor: colors.alertSoft,
      padding: spacing.md,
      color: colors.alert,
    },
  });
}
