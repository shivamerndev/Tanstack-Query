import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { createPost, getPost, updatePost, deletePost } from "../services/Post.service"

const usePostData = () => {
    
    const queryClient = useQueryClient()

    const createPosts = () => {
        const mutation = useMutation({
            mutationFn: createPost,
            onSuccess: (newPost) => {
                queryClient.setQueryData(["post"], (old) => [...(old || []), newPost])
                queryClient.invalidateQueries({ queryKey: ["post"] })
            }
        })
        return mutation
    }

    const getPosts = () => {
        const { data, isLoading, error } = useQuery({
            queryKey: ["post"],
            queryFn: getPost
        })

        return { data, isLoading, error }
    }

    const updatePosts = () => {
        const mutation = useMutation({
            mutationFn: ({ id, data }) => updatePost(id, data),
            onSuccess: (updatedPost) => {
                queryClient.setQueryData(["post"], (old) => old.map((post) => post.id === updatedPost.id ? updatedPost : post))
                queryClient.invalidateQueries({ queryKey: ["post"] })
            }
        })
        return mutation
    }

    const deletePosts = () => {
        const mutation = useMutation({
            mutationFn: deletePost,
            onSuccess: (deletedPost) => {
                queryClient.setQueryData(["post"], (old) => old.filter((post) => post.id !== deletedPost.id))
                queryClient.invalidateQueries({ queryKey: ["post"] })
            }
        })
        return mutation
    }

    return { getPosts, createPosts, updatePosts, deletePosts }
}
export default usePostData;