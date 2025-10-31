import React, { useState } from 'react'
import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLockLocked, cilUser, cilLowVision, cilEyedropper } from '@coreui/icons'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { setAuthData } from '../../../utils/auth'
import { loginApi } from '../../../api/authApi'
import { useToast } from '../../../utils/ToastContext'
import logo from '../../../assets/images/gyminine-icon.jpg'


const Login = () => {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      const data = await loginApi(email, password)
      if (data?.user?.role === 'Admin') {
        setAuthData(data.token, data.user)
        showToast('Login Successful!', 'success')
        navigate('/')
      } else {
        showToast('Access denied. Admins only!', 'danger')
      }
    } catch (err) {
      showToast(err.message || 'Login failed', 'danger')
    }
  }

  return (
    <div className="bg-light min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={6} lg={5}>
            <CCard className="shadow-lg border-0 rounded-4">
              <CCardBody className="p-5">
                {/* Logo */}
                <div className="text-center mb-4">
                  <img
                    src={logo} // Replace with your logo path
                    alt="Logo"
                    style={{ width: '80px', height: '80px' }}
                  />
                </div>

                <h2 className="text-center mb-2 fw-bold">Welcome Back</h2>
                <p className="text-center text-muted mb-4">Sign in to continue</p>

                <CForm onSubmit={handleLogin}>
                  {/* Email */}
                  <CInputGroup className="mb-3">
                    <CInputGroupText className="bg-white">
                      <CIcon icon={cilUser} />
                    </CInputGroupText>
                    <CFormInput
                      type="email"
                      placeholder="Email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </CInputGroup>

                  {/* Password with Eye Icon */}
                  <CInputGroup className="mb-4">
                    <CInputGroupText className="bg-white">
                      <CIcon icon={cilLockLocked} />
                    </CInputGroupText>
                    <CFormInput
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Password"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <CInputGroupText
                      role="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="bg-white"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </CInputGroupText>
                  </CInputGroup>

                  {/* Login Button */}
                  <CRow>
                    <CCol className="d-grid">
                      <CButton color="primary" type="submit" size="lg" className="rounded-pill">
                        Login
                      </CButton>
                    </CCol>
                  </CRow>
                </CForm>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Login
