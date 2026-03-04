import { create } from "zustand";

export const useBeginingStore = create((set) => ({
  introFinished: false,

  setIntroFinished: () =>
    set({ introFinished: true }),

  resetIntro: () =>
    set({ introFinished: false }),
}));
