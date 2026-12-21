import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "@/state/useAuthStore";
import { Platform } from "react-native";
import { useChatStore } from "@/state/useChatStore";
import React, { useEffect, useState } from "react";
import { supabase } from "@/services";
import {
  authenticateAsync,
  hasHardwareAsync,
  isEnrolledAsync,
} from "expo-local-authentication";
import BiometricUnlockScreen from "./BiometricUnlockScreen";
import { useAppColors } from "@/hooks/useAppColors";

export default function AppLayout() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const role = useAuthStore((state) => state.user?.role);
  const connectedConversationId = useChatStore(
    (state) => state.connectedConversationId,
  );

  const [biometricUnlocked, setBiometricUnlocked] = useState<boolean>(false);
  const [isUnlocking, setIsUnlocking] = useState<boolean>(false);
  const [biometricError, setBiometricError] = useState<string | null>(null);
  const requiresBiometricUnlock = Platform.OS === "android" && isAuthenticated;

  const { colors } = useAppColors();

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      useAuthStore.getState().restoreSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function unlockWithBiometrics() {
    setIsUnlocking(false);
    setBiometricError(null);

    try {
      const hasHardware = await hasHardwareAsync();
      const isEnrolled = await isEnrolledAsync();

      if (!hasHardware || !isEnrolled) {
        setBiometricError(
          "Stel biometrie (vingerafdruk of face-ID) in in je instellingen.",
        );
      }

      const res = await authenticateAsync({
        promptMessage: "Unlock AnoTalks",
        cancelLabel: "Cancel",
      });

      if (res.success) {
        setBiometricUnlocked(true);
      } else {
        setBiometricError("Verificatie niet compleet. Probeer a.u.b. opnieuw.");
      }
    } finally {
      setIsUnlocking(false);
    }
  }

  if (requiresBiometricUnlock && !biometricUnlocked) {
    return (
      <BiometricUnlockScreen
        onUnlock={() => void unlockWithBiometrics()}
        isUnlocking={isUnlocking}
        error={biometricError}
      />
    );
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.canvas,
          borderTopColor: colors.line,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Start",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: "Over ons",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={
                focused ? "information-circle" : "information-circle-outline"
              }
              size={size}
              color={color}
            />
          ),
        }}
      />
      {role === "admin" ? (
        <Tabs.Screen
          name="psychologistApplications"
          options={{
            title: "Aanmeldingen",
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name={focused ? "person-add" : "person-add-outline"}
                size={size}
                color={color}
              />
            ),
          }}
        />
      ) : (
        <Tabs.Screen
          name="psychologistApplications"
          options={{
            href: null,
          }}
        />
      )}
      <Tabs.Screen
        name="login"
        options={{
          title: "Login",
          href: isAuthenticated ? null : undefined,
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "person-circle" : "person-circle-outline"}
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Instellingen",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "settings" : "settings-outline"}
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen name="register" options={{ href: null }} />
      <Tabs.Screen
        name="chat"
        options={{
          href: connectedConversationId
            ? {
                pathname: "/chat",
                params: { conversationId: connectedConversationId },
              }
            : null,
          title: "Chat",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "chatbubbles" : "chatbubbles-outline"}
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen name="BiometricUnlockScreen" options={{ href: null }} />
    </Tabs>
  );
}
