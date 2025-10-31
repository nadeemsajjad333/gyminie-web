// src/views/trainers/TrainerListPage.js
import React from 'react'
import { CCard, CCardBody, CCardHeader, CRow, CCol } from '@coreui/react'
import MemberList from './MemberList'

const MemberListPage = () => {
  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardBody>
            <MemberList />
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default MemberListPage
