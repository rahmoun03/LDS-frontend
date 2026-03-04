import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useGetAccessToken = create(
  persist(
    (set) => ({
      access: null,
      isLoading: false,
      error: null,

      getAccess: async (access) => {
        set({ isLoading: true, error: null });
        try {
          console.log("this is the access token inside zustand : ", access);
          set({ access: access, isLoading: false });
        } catch (error) {
          set({ error: error.message, isLoading: false });
        }
      },

      clearAccess: () => {
        localStorage.removeItem("access-storage"); // force clear persist
        set({ access: null, isLoading: false, error: null });
      }
    }),
    {
      name: "access-storage", // key in localStorage
    }
  )
);
