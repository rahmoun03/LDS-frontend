import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {getProfileData , deleteUser} from '../api/auth'


export const useGetProfileData = () => {
    const { data: profile, isLoading, error } = useQuery({
        queryKey: ['profile'],
        queryFn: getProfileData,
    });
    return { profile, isLoading, error };
}


export const useDeleteProfile = () => {
    const queryClient = useQueryClient();

    const { mutate: deleteProfile, isPending, isSuccess, isError, error } = useMutation({
        mutationFn: (id) => deleteUser(id),

        // when delete success
        onSuccess: () => {
            // remove old cached profile
            queryClient.invalidateQueries({ queryKey: ['profile'] });
        }
    });

    return { deleteProfile, isPending, isSuccess, isError, error };
};
