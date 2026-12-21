import { router, Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "@/state/useAuthStore";
import { Alert, Platform } from "react-native";
import { useChatStore } from "@/state/useChatStore";
import { color } from "@/theme/colors";
import React, { useEffect, useState } from "react";
import { supabase } from "@/services";
import {
  authenticateAsync,
  hasHardwareAsync,
  isEnrolledAsync,
} from "expo-local-authentication";
import BiometricUnlockScreen from "./BiometricUnlockScreen";

export default function AppLayout() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);
  const role = useAuthStore((state) => state.user?.role);
  const connectedConversationId = useChatStore(
    (state) => state.connectedConversationId,
  );
  const setConnectedConversationId = useChatStore(
    (state) => state.setConnectedConversationId,
  );

  const [biometricUnlocked, setBiometricUnlocked] = useState<boolean>(false);
  const [isUnlocking, setIsUnlocking] = useState<boolean>(false);
  const [biometricError, setBiometricError] = useState<string | null>(null);
  const requiresBiometricUnlock = Platform.OS === "android" && isAuthenticated;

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
        tabBarActiveTintColor: color.primary,
        tabBarInactiveTintColor: color.muted,
        tabBarStyle: {
          backgroundColor: color.canvas,
          borderTopColor: color.line,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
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
          title: isAuthenticated ? "Log uit" : "Log in",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={
                isAuthenticated
                  ? focused
                    ? "log-out"
                    : "log-out-outline"
                  : focused
                    ? "person-circle"
                    : "person-circle-outline"
              }
              size={size}
              color={color}
            />
          ),
        }}
        listeners={{
          tabPress: (event) => {
            if (!isAuthenticated) return;

            event.preventDefault();

            const previousConversationId = connectedConversationId;
            setConnectedConversationId(null);

            void logout()
              .then(() => {
                router.replace("/");
              })
              .catch(() => {
                setConnectedConversationId(previousConversationId);
                Alert.alert("Uitloggen mislukt.", "Probeer opnieuw.");
              });
          },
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
