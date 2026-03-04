import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { PostProject } from "../../api/PostProject";


//GET
// export const useGetProject = () => {
//     const { data: project, isLoading, error } = useQuery({
//         queryKey: ["project"],
//         queryFn: () => getProject(),
//     });
//     return { project, isLoading, error };
// }

//POST
export const usePostProject = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (data) => {
            return PostProject(data)
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["project"] });
        },
    })
}
