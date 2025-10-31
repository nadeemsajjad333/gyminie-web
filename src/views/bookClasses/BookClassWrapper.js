// src/views/trainers/TrainerListPage.js
import React from 'react'
import { CCard, CCardBody, CCardHeader, CRow, CCol } from '@coreui/react'
import BookingList from './BookClassList'

const OrderListPage = () => {
  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardBody>
            <BookingList />
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default OrderListPage
