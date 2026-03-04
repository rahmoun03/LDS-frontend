import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { savedProfile ,GetsavedProfile, DeletesavedProfile } from '../api/savedProfile'

export const useGetSavedProfile = () => {

    const { data: likedProfile, isLoading, error } = useQuery({
        queryKey: ["likedProfile"],
        queryFn: GetsavedProfile,
    });
    return { likedProfile, isLoading, error };
}

export const useSaveProfile = () => {
    const queryClient = useQueryClient()

    const PostSaved = useMutation({
        mutationFn: ({id , score , req_id}) => {
            console.log("mutation qr : " , id , score)
            return savedProfile(id , score,req_id)
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["likedProfile"]);
        },
    });
    return PostSaved
}

export const useDeleteSavedProfile = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id) => {
            return DeletesavedProfile(id)
        }, 
        onSuccess: () => {
            console.log("✅ Request deleted successfully");
            queryClient.invalidateQueries({ queryKey: ["likedProfile"] });
        },
        onError: (error) => {
            console.error("❌ Failed to delete request:", error);
        },
    }
    )
}