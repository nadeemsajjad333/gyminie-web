// import React, { useState } from 'react'
// import {
//   CButton,
//   CCard,
//   CCardBody,
//   CCardHeader,
//   CCol,
//   CForm,
//   CFormInput,
//   CFormTextarea,
//   CFormSelect,
//   CInputGroup,
//   CInputGroupText,
//   CRow,
// } from '@coreui/react'
// import CIcon from '@coreui/icons-react'
// import { cilUser, cilPhone, cilEnvelopeClosed, cilHome} from '@coreui/icons'
// import { addExerciseApi } from '../../api/exerciseApi'
// import { useToast } from '../../utils/ToastContext'

// const AddExercise = () => {
//   const { showToast } = useToast()
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     branch_id: 1, // default branch
//     date_of_birth: '',
//     gender: '',
//     phone_number: '',
//     address: '',
//     height_cm: '',
//     weight_kg: '',
//   })

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     setFormData({ ...formData, [name]: value })
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     try {
//       const res = await addMemberApi(formData)
//       showToast(res.message, 'success'); // "Member added successfully"
//       console.log(JSON.stringify(res))
//     } catch (err) {
//       console.error(err)
//       showToast('Error adding member')
//     }
//   }

//   return (
//     <CRow>
//       <CCol xs={12}>
//         <CCard className="mb-4">
//           <CCardHeader>
//             <strong>Add Member</strong>
//             <small className="ms-2 text-body-secondary">Fill in Member details</small>
//           </CCardHeader>
//           <CCardBody>
//             <CForm onSubmit={handleSubmit}>
//               {/* Name */}
//               <CInputGroup className="mb-3">
//                 <CInputGroupText>
//                   <CIcon icon={cilUser} />
//                 </CInputGroupText>
//                 <CFormInput
//                   placeholder="Full Name"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                 />
//               </CInputGroup>

//               {/* Email */}
//               <CInputGroup className="mb-3">
//                 <CInputGroupText>
//                   <CIcon icon={cilEnvelopeClosed} />
//                 </CInputGroupText>
//                 <CFormInput
//                   type="email"
//                   placeholder="Email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                 />
//               </CInputGroup>

//               {/* Date of Birth */}
//               <CInputGroup className="mb-3">
//                 <CInputGroupText>Date of Birth</CInputGroupText>
//                 <CFormInput
//                   type="date"
//                   name="date_of_birth"
//                   value={formData.date_of_birth}
//                   onChange={handleChange}
//                   required
//                 />
//               </CInputGroup>

//               {/* Gender */}
//               <CInputGroup className="mb-3">
//                 <CInputGroupText>Gender</CInputGroupText>
//                 <CFormSelect
//                   name="gender"
//                   value={formData.gender}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">Select Gender</option>
//                   <option value="male">Male</option>
//                   <option value="female">Female</option>
//                 </CFormSelect>
//               </CInputGroup>

//               {/* Phone */}
//               <CInputGroup className="mb-3">
//                 <CInputGroupText>
//                   <CIcon icon={cilPhone} />
//                 </CInputGroupText>
//                 <CFormInput
//                   placeholder="Phone Number"
//                   name="phone_number"
//                   value={formData.phone_number}
//                   onChange={handleChange}
//                 />
//               </CInputGroup>

//               {/* Address */}
//               <CInputGroup className="mb-3">
//                 <CInputGroupText>
//                   <CIcon icon={cilHome} />
//                 </CInputGroupText>
//                 <CFormTextarea
//                   placeholder="Address"
//                   name="address"
//                   value={formData.address}
//                   onChange={handleChange}
//                   rows={2}
//                 />
//               </CInputGroup>

//               {/* Height (cm) */}
//               <CInputGroup className="mb-3">
//                 <CInputGroupText>Height (cm)</CInputGroupText>
//                 <CFormInput
//                   type="number"
//                   name="height_cm"
//                   value={formData.height_cm}
//                   onChange={handleChange}
//                   min="0"
//                   required
//                 />
//               </CInputGroup>

//               {/* Weight (kg) */}
//               <CInputGroup className="mb-3">
//                 <CInputGroupText>Weight (kg)</CInputGroupText>
//                 <CFormInput
//                   type="number"
//                   name="weight_kg"
//                   value={formData.weight_kg}
//                   onChange={handleChange}
//                   min="0"
//                   required
//                 />
//               </CInputGroup>

//               <div className="d-grid">
//                 <CButton color="success" type="submit">
//                   Add Member
//                 </CButton>
//               </div>
//             </CForm>
//           </CCardBody>
//         </CCard>
//       </CCol>
//     </CRow>
//   )
// }

// export default AddExercise

import React, { useState } from 'react'
import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CForm,
  CFormInput,
  CFormTextarea,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilFire, cilNotes, cilList } from '@coreui/icons'
import { addExerciseApi } from '../../api/exerciseApi'
import { useToast } from '../../utils/ToastContext'

const AddExercise = () => {
  const { showToast } = useToast()
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: '',
    calories_burned: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await addExerciseApi(formData)
      showToast(res.message || 'Exercise added successfully', 'success')
      console.log(JSON.stringify(res))
      // Reset form after submit
      setFormData({
        name: '',
        description: '',
        type: '',
        calories_burned: '',
      })
    } catch (err) {
      console.error(err)
      showToast(err.message || 'Error adding exercise')
    }
  }

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardHeader>
            <strong>Add Exercise</strong>
            <small className="ms-2 text-body-secondary">Fill in Exercise details</small>
          </CCardHeader>
          <CCardBody>
            <CForm onSubmit={handleSubmit}>
              {/* Exercise Name */}
              <CInputGroup className="mb-3">
                <CInputGroupText>
                  <CIcon icon={cilList} />
                </CInputGroupText>
                <CFormInput
                  placeholder="Exercise Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </CInputGroup>

              {/* Description */}
              <CInputGroup className="mb-3">
                <CInputGroupText>
                  <CIcon icon={cilNotes} />
                </CInputGroupText>
                <CFormTextarea
                  placeholder="Description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={2}
                  required
                />
              </CInputGroup>

              {/* Type */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Type</CInputGroupText>
                <CFormSelect
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Type</option>
                  <option value="cardio">Cardio</option>
                  <option value="strength">Strength</option>
                  <option value="flexibility">Flexibility</option>
                  <option value="balance">Balance</option>
                </CFormSelect>
              </CInputGroup>

              {/* Calories Burned */}
              <CInputGroup className="mb-3">
                <CInputGroupText>
                  <CIcon icon={cilFire} />
                </CInputGroupText>
                <CFormInput
                  type="number"
                  placeholder="Calories Burned"
                  name="calories_burned"
                  value={formData.calories_burned}
                  onChange={handleChange}
                  min="0"
                  required
                />
              </CInputGroup>

              <div className="d-grid">
                <CButton color="success" type="submit">
                  Add Exercise
                </CButton>
              </div>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default AddExercise
