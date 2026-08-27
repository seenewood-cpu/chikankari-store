"use client";

import { create } from "zustand";
import { supabase } from "./supabase";

interface AuthStore {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: { email: string; id: string } | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  checkSession: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>()((set) => ({
  isAuthenticated: false,
  isLoading: true,
  user: null,

  login: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user) {
      return false;
    }

    set({
      isAuthenticated: true,
      user: { email: data.user.email ?? "", id: data.user.id },
    });
    return true;
  },

  logout: async () => {
    await supabase.auth.signOut();
    set({ isAuthenticated: false, user: null });
  },

  checkSession: async () => {
    const { data } = await supabase.auth.getSession();
    if (data.session?.user) {
      set({
        isAuthenticated: true,
        isLoading: false,
        user: {
          email: data.session.user.email ?? "",
          id: data.session.user.id,
        },
      });
    } else {
      set({ isAuthenticated: false, isLoading: false, user: null });
    }
  },
}));
