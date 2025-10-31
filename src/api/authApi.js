// authApi.js
import api from './api'

// 🔹 Login
export const loginApi = async (email, password) => {
  try {
    const response = await api.post('/admin/login', { email, password })
    return response.data // { message, token, user }
  } catch (error) {
    throw error.response?.data || { message: 'Login failed' }
  }
}

// 🔹 Logout
export const logoutApi = async () => {
  try {
    const response = await api.post('/admin/logout')
    return response.data // { message }
  } catch (error) {
    throw error.response?.data || { message: 'Logout failed' }
  }
}
