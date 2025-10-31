import { clearAuthData } from '../utils/auth'
import { useNavigate } from 'react-router-dom'
import { logoutApi } from '../api/authApi'
import { useToast } from './ToastContext'

export const useHandleLogout = () => {
  const navigate = useNavigate()
  const { showToast } = useToast()

  const handleLogout = async () => {
    try {
      const data = await logoutApi()
      clearAuthData()
      showToast(data.message, 'success')
      navigate('/login')
    } catch (error) {
      throw error.response?.data || { message: 'Logout failed' }
    }
  }

  return handleLogout
}
