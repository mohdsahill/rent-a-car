import axios from 'axios'

const api = axios.create({
    baseURL: 'https://rent-a-car-api-0oy2.onrender.com'
})

export default api