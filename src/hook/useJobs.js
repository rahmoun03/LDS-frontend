
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { PostJobsOffers, GetRecJobsOffers, jobs, recommendedCandidates } from '../api/jobs'

const queryKeys = {
    jobs: ['jobs'],
    //   adminRequests: ['adminRequests'],
}

export const useGetJobs = (params) => {
    const { data: jobs, isLoading, error } = useQuery({
        queryKey: [...queryKeys.jobs, params],
        queryFn: () => GetRecJobsOffers(params),
    });
    return { jobs, isLoading, error }
}


export const usePostJobOffers = () => {
    const queryClient = useQueryClient()

    const PostJobOffers = useMutation({
        mutationFn: (payload) => {
            return PostJobsOffers(payload)
        },
        onSuccess: () => {
            // invalidate the query so data refetches
            console.log('Job offers posted successfully');
            queryClient.invalidateQueries({
                queryKey: queryKeys.jobs,
            })

        },
    })

    return PostJobOffers
}
