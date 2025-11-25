// src/views/trainers/TrainerListPage.js
import { CCard, CCardBody, CCol, CRow } from '@coreui/react'
import BannerList from './BannerList'

const BannerListPage = () => {
  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardBody>
            <BannerList />
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default BannerListPage
