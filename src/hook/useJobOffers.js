import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { GetAllJobOffer, PostJobOffer, UpdateJobOffer, DeleteJobOfferById, DeleteAllJobOffers, GetJobOfferByid } from '../api/staff/hive/jopOffers'

const queryKeys = {
    jobOffers: ['jobOffers'],
    //   adminRequests: ['adminRequests'],
}

export const useGetJobOffers = () => {
    const { data: jobOffers, isLoading, error } = useQuery({
        queryKey: queryKeys.jobOffers,
        queryFn: GetAllJobOffer,
    });
    return { jobOffers, isLoading, error }
}

export const useGetJobOffersById = (id) => {
    const { data: jobOffer, isLoading, error } = useQuery({
        queryKey: [...queryKeys.jobOffers, id],
        queryFn: () => GetJobOfferByid(id),
    });
    return { jobOffer, isLoading, error }
}


export const useUpdateJobOffer = () => {
    const queryClient = useQueryClient()

    const UpdateOffer = useMutation({
        mutationFn: ({ id, payload }) => {
            return UpdateJobOffer(id, payload)
        },
        onSuccess: () => {
            // invalidate the query so data refetches
            queryClient.invalidateQueries({
                queryKey: queryKeys.jobOffers,
            })
            //   queryClient.invalidateQueries(['requests'])
            // queryClient.invalidateQueries(['notification'])
        },
    })

    return UpdateOffer
}


export const usePostJobOffer = () => {
    const queryClient = useQueryClient()
    console.log('usePostJobOffer called');
    const PostOffer = useMutation({
        mutationFn: ({ id, payload }) => {
            return PostJobOffer(id, payload)
        },
        onSuccess: () => {
            // invalidate the query so data refetches
            queryClient.invalidateQueries({
                queryKey: queryKeys.jobOffers,
            })
            //   queryClient.invalidateQueries(['requests'])
            // queryClient.invalidateQueries(['notification'])
        },
    })

    return PostOffer
}


export const useDeleteJobOfferById = () => {
    const queryClient = useQueryClient()

    const DeleteOffer = useMutation({
        mutationFn: (id) => {
            return DeleteJobOfferById(id)
        },
        onSuccess: () => {
            // invalidate the query so data refetches
            queryClient.invalidateQueries({
                queryKey: queryKeys.jobOffers,
            })
            //   queryClient.invalidateQueries(['requests'])
            // queryClient.invalidateQueries(['notification'])
        },
    })

    return DeleteOffer
}  

export const useDeleteAllJobOffers = () => {
    const queryClient = useQueryClient()

    const DeleteOffers = useMutation({
        mutationFn: () => {
            return DeleteAllJobOffers()
        },
        onSuccess: () => {
            // invalidate the query so data refetches
            queryClient.invalidateQueries({
                queryKey: queryKeys.jobOffers,
            })
            //   queryClient.invalidateQueries(['requests'])
            // queryClient.invalidateQueries(['notification'])
        },
    })

    return DeleteOffers
}   