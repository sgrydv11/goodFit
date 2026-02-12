import api from "./api.js";

export const sendInterestRequest = async (toUserId) => {
  const { data } = await api.post("/interest/send", { toUserId });
  return data;
};

export const fetchReceivedInterests = async () => {
  const { data } = await api.get("/interest/received");
  return data;
};

export const fetchSentInterests = async () => {
  const { data } = await api.get("/interest/sent");
  return data;
};

export const fetchMatches = async () => {
  const { data } = await api.get("/interest/matches");
  return data;
};

