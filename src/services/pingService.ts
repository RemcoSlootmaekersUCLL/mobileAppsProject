import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import Constants from "expo-constants";
import { Platform } from "react-native";

const { supabaseUrl, supabaseKey } = Constants.expoConfig?.extra ?? {};
export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    storage: Platform.OS === "web" ? undefined : AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: Platform.OS === "web",
  },
});

export async function ping(): Promise<Object> {
  const res = await supabase.functions.invoke("ping");

  if (res.error) {
    throw new Error(res.error);
  }

  return res.data;
}
