import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { EditRequests, GetAdminRequests, GetAllClient } from '../api/staff/hive/requests'
import { UploadResumes } from '../api/staff/hive/uploadResumes'
import { AddNote } from '../api/staff/hive/Note'
import { GetCandidateRequests, GetAllCandidate, UpdateCadidateStatus } from '../api/staff/hive/requests'
// import {useGetProfileData} from './useProfile'


export const queryKeys = {
  adminRequests: ["adminReq"], // define a consistent query key
  candidate: ["candidate"],
  listcandi: ["listcandidate"],
  listclient: ["listclient"]
}

export const useAdminHiveReq = () => {
  const queryClient = useQueryClient()

  const EditReq = useMutation({
    mutationFn: ({ id, status }) => {
      console.log("mutation qr :", id, status)
      return EditRequests(id, status)
    },
    onSuccess: () => {
      // invalidate the query so data refetches
      queryClient.invalidateQueries({
        queryKey: queryKeys.adminRequests,
      })
      queryClient.invalidateQueries(['requests'])
      // queryClient.invalidateQueries(['notification'])
    },
  })

  return EditReq
}

export const useGetAdminReq = () => {
  const { data: AdminReq, isLoading, error } = useQuery({
    queryKey: queryKeys.adminRequests,
    queryFn: GetAdminRequests,
  });
  return { AdminReq, isLoading, error }
}


export const useAllClient = () => {
  const { data: AllClient, isLoading, error } = useQuery({
    queryKey: queryKeys.listclient,
    queryFn: GetAllClient,
  })
  return { AllClient, isLoading, error }
}

export const useGetCandidateRequests = () => {
  const { data: CandidateRequests, isLoading, error } = useQuery({
    queryKey: queryKeys.candidate,
    queryFn: GetCandidateRequests,
  })
  return { CandidateRequests, isLoading, error }
}


export const useUpdateStatus = () => {
  const queryClient = useQueryClient()

  const updateStatus = useMutation({
    mutationFn: ({ id, payload }) => {
      return UpdateCadidateStatus(id, payload)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.candidate,
      })
      queryClient.invalidateQueries(["profile"]);
    },
  })

  return updateStatus
}


export const useGetAllCandidate = () => {
  const { data: listCandidate, isLoading, error } = useQuery({
    queryKey: queryKeys.listcandi,
    queryFn: GetAllCandidate,
  })
  return { listCandidate, isLoading, error }
}



export const useUploadResumes = () => {
  const queryClient = useQueryClient()

  const updateStatus = useMutation({
    mutationFn: (payload) => {
      return UploadResumes(payload)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.listcandi,
      })
    },
  })

  return updateStatus
}

export const useAddNote = () => {
  const queryClient = useQueryClient()

  const updateStatus = useMutation({
    mutationFn: ({ id, payload }) => {
      console.log("this is the data note : ", id, payload)

      return AddNote(id, payload)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.listcandi,
      })
    },
  })

  return updateStatus
}
