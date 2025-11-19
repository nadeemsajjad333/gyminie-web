import { CCard, CCardBody, CCol, CRow } from '@coreui/react'
import GroupList from './GroupList'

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
