// api.js
import axios from 'axios'
import { getAuthToken } from '../utils/auth'

const API_BASE_URL = 'https://dev-api.gyminine.com/'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': true,
  },
  maxRedirects: 0, // Prevents silent redirect to HTML login
  validateStatus: (status) => status < 400, // Allow manual handling of redirects
})

// 🔹 Request interceptor to attach token
api.interceptors.request.use(
  (config) => {
    const token = getAuthToken()
    console.log(token)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

export default api
