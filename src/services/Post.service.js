import axios from "../utils/axios.utils"

const createPost = (data) => axios.post("/posts", data)

const getPost = () => axios.get("/posts")

const updatePost = (id, data) => axios.put(`/posts/${id}`, data)

const deletePost = (id) => axios.delete(`/posts/${id}`)

export { createPost, getPost, updatePost, deletePost }