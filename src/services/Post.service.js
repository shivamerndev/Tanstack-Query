import API_URL from "../utils/axios.utils"

const createPost = (data) => API_URL.post("/posts", data)

const getPost = () => API_URL.get("/posts")

const updatePost = (id, data) => API_URL.put(`/posts/${id}`, data)

const deletePost = (id) => API_URL.delete(`/posts/${id}`)

export { createPost, getPost, updatePost, deletePost }