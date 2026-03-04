import { create } from "zustand";


export const storeVerified = create((set,get) => ({
    verify : null,
    setVerify : (flag) => {
        set({verify :flag })
    }
}));