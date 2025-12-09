import { CCard, CCardBody, CCol, CRow } from '@coreui/react'
import LanguagesList from './LanguagesList'

const LanguageListPage = () => {
  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardBody>
            <LanguagesList />
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default LanguageListPage
