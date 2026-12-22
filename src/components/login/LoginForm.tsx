import { View, StyleSheet } from "react-native";
import { Text } from "../primitives";
import InputField from "../InputField";
import { StyledButton } from "../StyledButton";
import { LoginRequest } from "@/types";
import { useState } from "react";
import { router } from "expo-router";
import { spacing } from "@/theme/spacing";
import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";

interface LoginFormProps {
  form: LoginRequest;
  submitting: boolean;
  onFieldChange: (field: keyof LoginRequest, value: string) => void;
  onSubmit: (login: LoginRequest) => Promise<void>;
}

export default function LoginForm({
  form,
  submitting,
  onFieldChange,
  onSubmit,
}: LoginFormProps) {
  const [error, setError] = useState<string | null>(null);
  const { colors } = useAppColors();
  const styles = createStyles(colors);

  async function handleSubmit() {
    setError(null);

    if (!form.email.trim() || !form.password) {
      setError("Vul alle velden in.");
      return;
    }

    try {
      await onSubmit({
        ...form,
        email: form.email.trim(),
      });
    } catch {
      setError("Inloggen mislukt. Controleer je e-mail en wachtwoord.");
    }
  }
  return (
    <>
      <View style={styles.brand}>
        <Text size="xl" weight="bold" align="center">
          AnoTalks
        </Text>

        <Text size="sm" align="center">
          Meld je aan als psycholoog
        </Text>
      </View>

      <View style={styles.card}>
        <View style={styles.form}>
          <View style={styles.heading}>
            <Text size="lg" weight="bold">
              Welkom terug
            </Text>
          </View>
          <InputField
            label="E-mailadres"
            value={form.email}
            onChangeText={(text) => onFieldChange("email", text)}
            placeholder="Jouw email"
            keyboardType="email-address"
            autoCapitalize="none"
            testID="email-input"
          />
          <InputField
            label="Wachtwoord"
            value={form.password}
            onChangeText={(text) => onFieldChange("password", text)}
            secureTextEntry
            autoCapitalize="none"
            placeholder="Wachtwoord"
            testID="password-input"
          />
          {error ? (
            <View accessibilityRole="alert" style={styles.error}>
              <Text size="sm" color={colors.alert}>
                {error}
              </Text>
            </View>
          ) : null}
          <StyledButton
            label="Aanmelden"
            onPress={handleSubmit}
            isLoading={submitting}
            testID="login-button"
            backgroundColor={colors.primary}
            textColor={colors.surface}
          />
          <StyledButton
            label="Nog geen account?"
            onPress={() => router.push("/register")}
            variant="secondary"
          />
        </View>
      </View>
    </>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: colors.canvas,
    },
    flex: {
      flex: 1,
    },
    scroll: {
      flexGrow: 1,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
      paddingBottom: spacing.lg,
      gap: 16,
    },
    brand: {
      alignItems: "center",
      gap: 8,
    },
    brandMark: {
      width: 64,
      height: 64,
      borderRadius: 32,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.line,
      elevation: 2,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: spacing.md,
      elevation: 3,
    },
    form: {
      gap: 12,
    },
    heading: {
      gap: 4,
    },
    error: {
      borderRadius: 10,
      backgroundColor: colors.alertSoft,
      padding: spacing.md,
      color: colors.alert,
    },
  });
}
