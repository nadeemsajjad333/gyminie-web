// ToastContext.jsx
import React, { createContext, useContext, useRef, useState } from 'react'
import { CToaster, CToast, CToastBody, CToastClose } from '@coreui/react'

const ToastContext = createContext()

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState(null)
  const toaster = useRef()

  const showToast = (message, type = 'danger') => {
    setToast(
      <CToast autohide delay={3000} color={type} className="text-white mt-2  me-2">
        <div className="d-flex">
          <CToastBody>{message}</CToastBody>
          <CToastClose className="me-2 m-auto" />
        </div>
      </CToast>,
    )
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <CToaster ref={toaster} push={toast} placement="top-end" />
    </ToastContext.Provider>
  )
}

export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used inside ToastProvider')
  }
  return context
}
