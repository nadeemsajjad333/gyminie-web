import React from 'react'
import { CCard, CCardBody, CCardHeader, CRow, CCol } from '@coreui/react'
import PackageTypeList from './PTypeList'

const PTypeListPage = () => {
  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardBody>
            <PackageTypeList />
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default PTypeListPage
