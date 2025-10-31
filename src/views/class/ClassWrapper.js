// src/views/trainers/TrainerListPage.js
import React from 'react'
import { CCard, CCardBody, CCardHeader, CRow, CCol } from '@coreui/react'
import ClassList from './ClassList'

const ClassListPage = () => {
  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardBody>
            <ClassList />
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default ClassListPage
