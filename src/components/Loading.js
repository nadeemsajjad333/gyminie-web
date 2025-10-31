// src/components/Loading.jsx
import React from 'react'
import { CSpinner } from '@coreui/react'

const Loading = ({ text = 'Loading...' }) => {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center py-5">
      <CSpinner color="primary" style={{ width: '3rem', height: '3rem' }} />
      <span className="mt-3">{text}</span>
    </div>
  )
}

export default Loading
