import axios from "axios"

const axiosUtility = axios.create({
    baseURL: "https://69f63aa4a72f01a951b94323.mockapi.io/api",
    headers: {
        "Content-Type": "application/json"
    }
})

export default axiosUtility