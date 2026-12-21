import { create } from "zustand";
import {
  login as loginService,
  logout as logoutService,
  mapSupabaseUser,
} from "../services";
import type { User } from "../types/User";
import { AuthSession as Session } from "@supabase/supabase-js";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  restoreSession: (session: Session | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const user = await loginService(email, password);
      set({ user, isAuthenticated: true, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
  logout: async () => {
    set({ isAuthenticated: false });

    try {
      await logoutService();
      set({ user: null });
    } catch (error) {
      set({ isAuthenticated: true });
      throw error;
    }
  },
  restoreSession: (session) => {
    const user = session
      ? mapSupabaseUser(session.user, session.access_token)
      : null;

    set({
      user,
      isAuthenticated: user !== null,
      isLoading: false,
    });
  },
}));
