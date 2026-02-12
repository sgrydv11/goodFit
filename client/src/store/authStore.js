import { create } from "zustand";

const storageKey = "shreematch_auth";

const getInitialState = () => {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return { token: null, user: null };
    return JSON.parse(raw);
  } catch {
    return { token: null, user: null };
  }
};

const useAuthStore = create((set) => ({
  ...getInitialState(),
  isAuthenticated: false,
  setAuth: (token, user) => {
    const payload = { token, user };
    window.localStorage.setItem(storageKey, JSON.stringify(payload));
    set({ token, user, isAuthenticated: !!token });
  },
  logout: () => {
    window.localStorage.removeItem(storageKey);
    set({ token: null, user: null, isAuthenticated: false });
  },
  hydrate: () => {
    const state = getInitialState();
    set({ ...state, isAuthenticated: !!state.token });
  }
}));

export default useAuthStore;

