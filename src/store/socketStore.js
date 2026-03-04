// store/socketStore.js
import { create } from "zustand";
import { useNotificationStore } from '../store/StoreNotification';
// import { useGetAccessToken } from '../store/useAccessToken'

const WS_URL = `${window.location.protocol === 'https:' ? 'wss' : 'ws'}://${window.location.host}/ws/notifications/`;


export const useSocketStore = create((set, get) => ({
    socket: null,

    connect: (access) => {
        if (get().socket) return; // avoid reconnecting

        const ws = new WebSocket(`${WS_URL}?access=${access}`);

        ws.onopen = () => {
            console.log("WebSocket connected");
        };

        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            console.log("Received:", data);
            import("../store/StoreNotification").then(({ useNotificationStore }) => {
                useNotificationStore.getState().addNotification(data);
            });
        };

        ws.onclose = () => {
            console.log("WebSocket disconnected");
            set({ socket: null });
        };

        ws.onerror = (err) => {
            console.error("WebSocket error:", err);
        };

        set({ socket: ws });
        if (ws.readyState === 1) {
            ws.close();
        }
    },

    send: (payload) => {
        const ws = get().socket;
        if (ws && ws.readyState === WebSocket.OPEN) {
            console.log('this is my data inside send fun ;,' , payload)
            ws.send(JSON.stringify(payload));
        } else {
            console.warn("WebSocket not connected");
        }
    },
}));
