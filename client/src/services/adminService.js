import api from "./api.js";

export const fetchAdminUsers = async (params = {}) => {
  const { data } = await api.get("/admin/users", { params });
  return data;
};

export const fetchAdminProfiles = async (params = {}) => {
  const { data } = await api.get("/admin/profiles", { params });
  return data;
};

export const approveProfile = async (profileId) => {
  const { data } = await api.put(`/admin/profile/${profileId}/approve`);
  return data;
};

export const rejectProfile = async (profileId) => {
  const { data } = await api.put(`/admin/profile/${profileId}/reject`);
  return data;
};

export const deleteUser = async (userId) => {
  await api.delete(`/admin/user/${userId}`);
};

export const fetchStats = async () => {
  const { data } = await api.get("/admin/stats");
  return data;
};

