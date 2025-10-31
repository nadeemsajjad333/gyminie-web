// src/views/trainers/TrainerListPage.js
import React from 'react'
import { CCard, CCardBody, CCardHeader, CRow, CCol } from '@coreui/react'
import TrainerList from './TrainerList'

const TrainerListPage = () => {
  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardBody>
            <TrainerList />
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default TrainerListPage
