// import React, { useState } from 'react'
// import {
//   CButton,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CForm,
//   CFormInput,
//   CFormTextarea,
//   CFormSelect,
// } from '@coreui/react'
// import { FaDumbbell } from "react-icons/fa";
// import { addExerciseApi } from '../../api/exerciseApi'
// import { useToast } from '../../utils/ToastContext'

// const AddGroupModal = () => {
//   const { showToast } = useToast()
//   const [visible, setVisible] = useState(false)
//   const [formData, setFormData] = useState({
//     name: '',
//     description: '',
//     type: '',
//     calories_burned: '',
//   })

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     setFormData({ ...formData, [name]: value })
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     try {
//       const res = await addExerciseApi(formData)
//       showToast("Exercise Added Successfully!!", 'success')
//       setVisible(false)
//       setFormData({ name: '', description: '', type: '', calories_burned: '' })
//     } catch (err) {
//       console.error(err)
//       showToast('Error adding exercise')
//     }
//   }

//   return (
//     <>
//       {/* Button to open modal */}
//       <CButton color="primary" onClick={() => setVisible(true)}>
//         <FaDumbbell/> Add Exercise
//       </CButton>

//       {/* Modal with form */}
//       <CModal visible={visible} onClose={() => setVisible(false)} alignment="center">
//         <CModalHeader closeButton>
//           <CModalTitle>Add Exercise</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <CForm onSubmit={handleSubmit}>
//             {/* Name */}
//             <CFormInput
//               className="mb-3"
//               placeholder="Exercise Name"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               required
//             />

//             {/* Description */}
//             <CFormTextarea
//               className="mb-3"
//               placeholder="Description"
//               name="description"
//               value={formData.description}
//               onChange={handleChange}
//               rows={2}
//               required
//             />

//             {/* Type */}
//             <CFormSelect
//               className="mb-3"
//               name="type"
//               value={formData.type}
//               onChange={handleChange}
//               required
//             >
//               <option value="">Select Type</option>
//               <option value="cardio">Cardio</option>
//               <option value="strength">Strength</option>
//               <option value="flexibility">Flexibility</option>
//               <option value="balance">Balance</option>
//             </CFormSelect>

//             {/* Calories Burned */}
//             <CFormInput
//               className="mb-3"
//               type="number"
//               placeholder="Calories Burned"
//               name="calories_burned"
//               value={formData.calories_burned}
//               onChange={handleChange}
//               required
//             />

//             <CModalFooter>
//               <CButton color="secondary" onClick={() => setVisible(false)}>
//                 Cancel
//               </CButton>
//               <CButton color="primary" type="submit">
//                 Save Exercise
//               </CButton>
//             </CModalFooter>
//           </CForm>
//         </CModalBody>
//       </CModal>
//     </>
//   )
// }

// export default AddGroupModal

import {
  CButton,
  CForm,
  CFormInput,
  CFormSelect,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
} from '@coreui/react'
import { useState } from 'react'
import { FaUsers } from "react-icons/fa"
import { addGroupApi } from '../../api/groupApi'
import { useToast } from '../../utils/ToastContext'

const AddGroupModal = () => {
  const { showToast } = useToast()
  const [visible, setVisible] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    type: '',
    status: 'true', // default true
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        ...formData,
        status: formData.status === 'true' ? true : false, // ensure boolean
      }
      await addGroupApi(payload)
      showToast("Group Added Successfully!!", 'success')
      setVisible(false)
      setFormData({ title: '', type: '', status: 'true' })
    } catch (err) {
      console.error(err)
      showToast(err.message || 'Error adding group', 'error')
    }
  }

  return (
    <>
      {/* Button to open modal */}
      <CButton color="primary" variant="outline" onClick={() => setVisible(true)}>
        <FaUsers /> Add Group
      </CButton>

      {/* Modal */}
      <CModal visible={visible} onClose={() => setVisible(false)} alignment="center">
        <CModalHeader closeButton>
          <CModalTitle>Add Group</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CForm onSubmit={handleSubmit}>
            {/* Group Title */}
            <CFormInput
              className="mb-3"
              placeholder="Group Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />

            {/* Group Title Arabic */}
            <CFormInput
              className="mb-3"
              placeholder="Group Title (Arabic)"
              name="title"
              // value={formData.title}
              // onChange={handleChange}
              required
            />

            {/* Type */}
            <CFormSelect
              className="mb-3"
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <option value="">Select Type</option>
              <option value="exercises">Exercises</option>
              <option value="membership">Membership</option>
            </CFormSelect>

            {/* Status */}
            <CFormSelect
              className="mb-3"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </CFormSelect>

            <CModalFooter>
              <CButton color="secondary" onClick={() => setVisible(false)}>
                Cancel
              </CButton>
              <CButton color="primary" type="submit">
                Save Group
              </CButton>
            </CModalFooter>
          </CForm>
        </CModalBody>
      </CModal>
    </>
  )
}

export default AddGroupModal
