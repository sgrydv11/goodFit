import api from "./api.js";

export const fetchProfiles = async (params = {}) => {
  const { data } = await api.get("/profile", { params });
  return data;
};

export const fetchMyProfile = async () => {
  const { data } = await api.get("/profile/me");
  return data;
};

export const fetchProfileById = async (id) => {
  const { data } = await api.get(`/profile/${id}`);
  return data;
};

export const createOrUpdateProfile = async (payload, existingId) => {
  if (existingId) {
    const { data } = await api.put(`/profile/${existingId}`, payload);
    return data;
  }
  const { data } = await api.post("/profile", payload);
  return data;
};

