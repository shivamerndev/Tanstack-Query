import axios from "axios"

const API_URL = axios.create({
    baseURL: "https://69b6b95c583f543fbd9e622b.mockapi.io/api",
    headers: {
        "Content-Type": "application/json"
    }
})

export default API_URL