import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
    GetRequestNotification, SetNotificationAsReadById, SetAllNotificationAsRead,
    DeleteAllNotification
} from '../api/notifications'


// /notifications/${id}/ - display single notif

// /notifications/delete/${id} - delete single notif

// /notifications/clear/ - Delete all

// /notifications/read/${id}/ - read single notif

// /notifications/read/all/ - read all notifs




export const useGetNotificationRequests = () => {
    const { data: notification, isLoading, error } = useQuery({
        queryKey: ['notification'],
        queryFn: GetRequestNotification,
    });
    return { notification, isLoading, error };
}


export const useSetNotificationAsReadById = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id) => {
            return SetNotificationAsReadById(id)
        },
        onSuccess: () => {
            console.log("✅ Request deleted successfully");
            queryClient.invalidateQueries({ queryKey: ["notification"] });
        },
        onError: (error) => {
            console.error("❌ Failed to delete request:", error);
        },
    }
    )
}

export const useSetAllNotificationAsRead = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: () => {
            return SetAllNotificationAsRead()
        },
        onSuccess: () => {
            console.log("✅ Request deleted successfully");
            queryClient.invalidateQueries({ queryKey: ["notification"] });
        },
        onError: (error) => {
            console.error("❌ Failed to delete request:", error);
        },
    }
    )
}

export const useDeleteAllNotification = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: () => {
            return DeleteAllNotification()
        },
        onSuccess: () => {
            console.log("✅ Request deleted successfully");
            queryClient.invalidateQueries({ queryKey: ["notification"] });
        },
        onError: (error) => {
            console.error("❌ Failed to delete request:", error);
        },
    }
    )
}

