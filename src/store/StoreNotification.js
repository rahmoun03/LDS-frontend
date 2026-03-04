// store/notificationStore.js
import { create } from 'zustand';

export const useNotificationStore = create((set) => ({
  notifications: [],
  loading: false,

  setLoading: (value) => set({ loading: value }),

  addNotification: (notification) => {
    set({ loading: true });
    set((state) => ({
      notifications: [...state.notifications, notification],
      loading: false,
    }));
  },

  clearNotifications: () => {
    set({ loading: true });
    set({ notifications: [], loading: false });
  },
}));
