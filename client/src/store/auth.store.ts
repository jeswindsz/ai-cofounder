import { create } from "zustand";

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  credits: number;
};

type AuthState = {
  user: User | null;
  token: string | null;

  setAuth: (user: User, token: string) => void;

  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  
  // ✅ Restore persisted auth
  token: localStorage.getItem("token"),

  user: JSON.parse(
    localStorage.getItem("user") || "null"
  ),

  // ✅ Save auth
  setAuth: (user, token) => {

    localStorage.setItem("token", token);

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    set({
      user,
      token,
    });
  },

  // ✅ Logout
  logout: () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    set({
      user: null,
      token: null,
    });
  },
}));