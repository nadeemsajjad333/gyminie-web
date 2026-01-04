// // api.js
// import axios from 'axios'
// import { getAuthToken } from '../utils/auth'

// const API_BASE_URL = 'https://dev-api.gyminine.com/'

// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//     'ngrok-skip-browser-warning': true,
//   },
//   maxRedirects: 0, // Prevents silent redirect to HTML login
//   validateStatus: (status) => status < 400, // Allow manual handling of redirects
// })

// // 🔹 Request interceptor to attach token
// api.interceptors.request.use(
//   (config) => {
//     const token = getAuthToken()
//     console.log(token)
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`
//     }
//     return config
//   },
//   (error) => Promise.reject(error),
// )

// export default api



// api.js
import axios from 'axios'
import { getAuthToken } from '../utils/auth'

// const API_BASE_URL = 'https://dev-api.gyminine.com/'
const API_BASE_URL=import.meta.env.VITE_API_URL
console.log('API_BASE_URL1',API_BASE_URL)
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': true,
  },
  maxRedirects: 0,
  validateStatus: (status) => status < 400,
})

// 🔹 Request interceptor to attach token and handle Content-Type dynamically
api.interceptors.request.use(
  (config) => {
    const token = getAuthToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    // If data is FormData, remove Content-Type to let browser set it with boundary
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }
    
    return config
  },
  (error) => Promise.reject(error),
)

export default api