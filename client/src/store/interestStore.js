import { create } from "zustand";
import {
  sendInterestRequest,
  fetchReceivedInterests,
  fetchSentInterests,
  fetchMatches
} from "../services/interestService.js";

const useInterestStore = create((set) => ({
  sending: false,
  received: [],
  sent: [],
  matches: [],
  loading: false,
  sendInterest: async (toUserId) => {
    set({ sending: true });
    try {
      await sendInterestRequest(toUserId);
    } finally {
      set({ sending: false });
    }
  },
  loadReceived: async () => {
    set({ loading: true });
    try {
      const data = await fetchReceivedInterests();
      set({ received: data, loading: false });
    } catch (e) {
      console.error(e);
      set({ loading: false });
    }
  },
  loadSent: async () => {
    set({ loading: true });
    try {
      const data = await fetchSentInterests();
      set({ sent: data, loading: false });
    } catch (e) {
      console.error(e);
      set({ loading: false });
    }
  },
  loadMatches: async () => {
    set({ loading: true });
    try {
      const data = await fetchMatches();
      set({ matches: data, loading: false });
    } catch (e) {
      console.error(e);
      set({ loading: false });
    }
  }
}));

export default useInterestStore;

