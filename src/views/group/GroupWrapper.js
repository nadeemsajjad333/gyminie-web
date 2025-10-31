import React from 'react'
import { CCard, CCardBody, CCardHeader, CRow, CCol } from '@coreui/react'
import GroupList from './groupList'

const GroupListPage = () => {
  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardBody>
            <GroupList />
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default GroupListPage
