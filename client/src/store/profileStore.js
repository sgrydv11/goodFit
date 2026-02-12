import { create } from "zustand";
import { fetchProfiles } from "../services/profileService.js";

const useProfileStore = create((set) => ({
  listLoading: false,
  profiles: [],
  pagination: { page: 1, totalPages: 1, total: 0 },
  filters: {
    minAge: "",
    maxAge: "",
    religion: "",
    city: "",
    gender: "",
    sortBy: "age",
    sortOrder: "asc"
  },
  setFilters: (filters) => set({ filters }),
  loadProfiles: async (page = 1) => {
    set({ listLoading: true });
    try {
      const { filters } = useProfileStore.getState();
      const params = { page, limit: 10 };
      if (filters.minAge) params.minAge = filters.minAge;
      if (filters.maxAge) params.maxAge = filters.maxAge;
      if (filters.religion) params.religion = filters.religion;
      if (filters.city) params.city = filters.city;
      if (filters.gender) params.gender = filters.gender;
      if (filters.sortBy) params.sortBy = filters.sortBy;
      if (filters.sortOrder) params.sortOrder = filters.sortOrder;
      const data = await fetchProfiles(params);
      set({
        profiles: data.data,
        pagination: data.pagination,
        listLoading: false
      });
    } catch (e) {
      console.error("Failed to load profiles", e);
      set({ listLoading: false });
    }
  }
}));

export default useProfileStore;

