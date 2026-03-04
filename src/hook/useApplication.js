
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getApplications, getApplicationByid, ApplyToApplication, applications, ApplicationsByUser } from '../api/applications'


const queryKeys = {
    applications: ['applications'],
    jobs: ['jobOffers'],
}

export const useGetApplications = () => {
    const { data: applications, isLoading, error } = useQuery({
        queryKey: queryKeys.applications,
        queryFn: getApplications,
    });
    return { applications, isLoading, error }
}



// export const useGetApplicationsByUser = (userId) => {
//     const { data: applications, isLoading, error } = useQuery({
//         queryKey: [...queryKeys.applications, userId],
//         queryFn: () => ApplicationsByUser(userId),
//     });
//     return { applications, isLoading, error }
// }

export const useGetApplicationsByUser = () => {
    const queryClient = useQueryClient()

    const ToApplication = useMutation({
        mutationFn: (userId) => {
            return ApplicationsByUser(userId)
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: queryKeys.jobs,
            })
            // invalidate the query so data refetches
            // queryClient.invalidateQueries({
            //     queryKey: queryKeys.applications,
            // })

        },
    })

    return ToApplication
}


export const useApplyToApplication = () => {
    const queryClient = useQueryClient()

    const ToApplication = useMutation({
        mutationFn: (id) => {
            return ApplyToApplication(id)
        },
        onSuccess: () => {
            // invalidate the query so data refetches
            queryClient.invalidateQueries({
                queryKey: queryKeys.applications,
            })

        },
    })

    return ToApplication
}
