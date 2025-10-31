// src/views/trainers/TrainerListPage.js
import React from 'react'
import { CCard, CCardBody, CCardHeader, CRow, CCol } from '@coreui/react'
import PackagesList from './PackagesList'

const PackagesListPage = () => {
  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardBody>
            <PackagesList />
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default PackagesListPage
