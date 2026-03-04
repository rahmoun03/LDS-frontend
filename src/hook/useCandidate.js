
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {VerifyCandidate} from '../api/candidate'


// export const useGetNotificationRequests = () => {
//     const { data: notification, isLoading, error } = useQuery({
//         queryKey: ['verify'],
//         queryFn: GetRequestNotification,
//     });
//     return { notification, isLoading, error };
// }

export const useVerifyCandidate = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload) => {
            return VerifyCandidate(payload)
        },
        onSuccess: () => {
            // console.log("✅ Request deleted successfully");
            queryClient.invalidateQueries({ queryKey: ["verify"] });
        },
        onError: (error) => {
            console.error("❌ Failed to delete request:", error);
        },
    }
    )
}
