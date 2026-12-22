import { useCallback, useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAuthStore } from "@/state/useAuthStore";
import Header from "@/components/Header";
import { LoginRequest } from "@/types";
import { router } from "expo-router";
import LoginForm from "@/components/login/LoginForm";
import { spacing } from "@/theme/spacing";
import { useAppColors } from "@/hooks/useAppColors";
import { AppColors } from "@/theme/colors";
import { useChatStore } from "@/state/useChatStore";

const initialForm: LoginRequest = {
  email: "",
  password: "",
};

export default function LoginPage() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const login = useAuthStore((state) => state.login);

  const { colors } = useAppColors();
  const styles = createStyles(colors);

  function updateField(field: keyof LoginRequest, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(credentials: LoginRequest) {
    setSubmitting(true);
    try {
      await login(credentials.email, credentials.password);
      useChatStore.getState().resetConversation();
      router.replace("/");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Header />
        <LoginForm
          form={form}
          submitting={submitting}
          onFieldChange={updateField}
          onSubmit={handleSubmit}
        />
      </ScrollView>
    </SafeAreaView>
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
    error: {
      borderRadius: 10,
      backgroundColor: colors.alertSoft,
      padding: spacing.md,
      color: colors.alert,
    },
  });
}
