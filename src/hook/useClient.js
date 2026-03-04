
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ClientSidev } from '../api/client'

export const useGetRequestData = () => {
    const queryClient = useQueryClient()
    // const query = useQuery({ queryKey: ['todos'], queryFn: getTodos })
    const { data: requests, isLoading, error } = useQuery({
        queryKey: ["requests"],
        queryFn: ClientSidev.GetRequests,
    });
    return { requests, isLoading, error, queryClient };
}

export const useGetRequestById = (id) => {
    const { data: requests, isLoading, error } = useQuery({
        queryKey: ["requests", id],
        queryFn: () => ClientSidev.GetRequestById(id),
        enabled: !!id,
    });
    return { requests, isLoading, error };
};


export const usePostRequestData = () => {
    const queryClient = useQueryClient()

    const PostRequest = useMutation({
        mutationFn: (data) => {
            return ClientSidev.PostRequest(data)
        },
        onSuccess: () => {
            console.log('this is inside onSuccess')
            queryClient.invalidateQueries(["requests"]);
        },
    });
    return PostRequest
}
//here we stop we must add that update to the stastus at admin part for make the chande dynamique 
export const useUpdateRequest = () => {
    const queryClient = useQueryClient()

    const UpdateRequest = useMutation({
        mutationFn: ({ id, description, status }) => {
            return ClientSidev.UpdateRequest(id, description, status)
        },
        onSuccess: (id) => {
            console.log('this is inside onSuccess')
            queryClient.invalidateQueries(["requests", id]);
        },
    });
    return UpdateRequest
}

export const useDeleteRequests = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ClientSidev.DeleteRequest, // must accept an ID or payload
        onSuccess: () => {
            console.log("✅ Request deleted successfully");
            queryClient.invalidateQueries({ queryKey: ["requests"] });
        },
        onError: (error) => {
            console.error("❌ Failed to delete request:", error);
        },
    }
    )
}