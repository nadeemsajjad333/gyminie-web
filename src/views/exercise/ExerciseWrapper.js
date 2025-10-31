import React from 'react'
import { CCard, CCardBody, CCardHeader, CRow, CCol } from '@coreui/react'
import ExerciseList from './ExerciseList'

const ExerciseListPage = () => {
  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardBody>
            <ExerciseList />
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default ExerciseListPage
