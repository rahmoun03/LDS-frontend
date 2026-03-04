import { create } from 'zustand';
import { getProfileData } from '@/api/auth'

export const useCandidateUserStore = create((set) => ({
    user: null,
    isLoading: false,
    isLoggedIn: false,
    isHydrated: false,
    error: null,

    getUser: async () => {
        console.log('getUser called');
        set({ isLoading: true, error: null });
        try {
            const user = await getProfileData();
            console.log('profile fetched', user);
            set({ user, isLoading: false, isHydrated: true, isLoggedIn: true });
        } catch (error) {
            console.error('getUser error', error);
            set({
                error: error?.message || "Failed to fetch user",
                user: null,
                isLoading: false,
                isHydrated: true,
                isLoggedIn: false,
            });
        }
    },

    setUser: (user) => set({ user }),
    clearUser: () => set({ user: null, isHydrated: true, isLoading: false }),
}));


