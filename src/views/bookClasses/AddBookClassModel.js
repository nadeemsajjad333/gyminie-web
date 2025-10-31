// import React, { useState } from 'react'
// import {
//   CButton,
//   CCard,
//   CCardBody,
//   CCol,
//   CForm,
//   CFormInput,
//   CFormSelect,
//   CInputGroup,
//   CInputGroupText,
//   CRow,
// } from '@coreui/react'
// import { addOrderApi } from '../../api/orderApi'
// import { useToast } from '../../utils/ToastContext'

// const AddBooking = ({ members, packages, onClose, onSuccess }) => {
//   const { showToast } = useToast()

//   const [formData, setFormData] = useState({
//     member_id: '',
//     package_id: '',
//     start_date: '',
//     status: 'pending',
//     payment_status: 'unpaid',
//   })

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     setFormData({ ...formData, [name]: value })
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     try {
//       const res = await addOrderApi(formData)
//       showToast(res.message || 'Order added successfully', 'success')
//       if (onSuccess) onSuccess(res) // notify parent
//       onClose() // close modal
//     } catch (err) {
//       console.error(err)
//       showToast('Error adding order')
//     }
//   }

//   return (
//     <CRow>
//       <CCol xs={12}>
//         <CCard className="mb-4">
//           <CCardBody>
//             <CForm onSubmit={handleSubmit}>
//               {/* Member */}
//               <CInputGroup className="mb-3">
//                 <CInputGroupText>Member</CInputGroupText>
//                 <CFormSelect
//                   name="member_id"
//                   value={formData.member_id}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">Select Member</option>
//                   {members.map((m) => (
//                     <option key={m.id} value={m.id}>
//                       {m.user?.name}
//                     </option>
//                   ))}
//                 </CFormSelect>
//               </CInputGroup>

//               {/* Package */}
//               <CInputGroup className="mb-3">
//                 <CInputGroupText>Package</CInputGroupText>
//                 <CFormSelect
//                   name="package_id"
//                   value={formData.package_id}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">Select Package</option>
//                   {packages.map((p) => (
//                     <option key={p.id} value={p.id}>
//                       {p.name} - {p.price} SAR
//                     </option>
//                   ))}
//                 </CFormSelect>
//               </CInputGroup>

//               {/* Start Date */}
//               <CInputGroup className="mb-3">
//                 <CInputGroupText>Start Date</CInputGroupText>
//                 <CFormInput
//                   type="date"
//                   name="start_date"
//                   value={formData.start_date}
//                   onChange={handleChange}
//                   required
//                 />
//               </CInputGroup>

//               {/* Status */}
//               <CInputGroup className="mb-3">
//                 <CInputGroupText>Status</CInputGroupText>
//                 <CFormSelect
//                   name="status"
//                   value={formData.status}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="inactive">Inactive</option>
//                   <option value="active">Active</option>
//                 </CFormSelect>
//               </CInputGroup>

//               {/* Payment Status */}
//               <CInputGroup className="mb-3">
//                 <CInputGroupText>Payment Status</CInputGroupText>
//                 <CFormSelect
//                   name="payment_status"
//                   value={formData.payment_status}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="unpaid">Unpaid</option>
//                   <option value="paid">Paid</option>
//                 </CFormSelect>
//               </CInputGroup>

//               <div className="d-flex justify-content-end">
//                 <CButton color="secondary" onClick={onClose}>
//                   Cancel
//                 </CButton>
//                 <CButton className="ms-2" color="primary" type="submit">
//                   Add Order
//                 </CButton>
//               </div>
//             </CForm>
//           </CCardBody>
//         </CCard>
//       </CCol>
//     </CRow>
//   )
// }

// export default AddBooking


import React, { useState, useMemo } from 'react'
import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CForm,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import { addBookingApi } from '../../api/bookingApi'
import { useToast } from '../../utils/ToastContext'

const AddBooking = ({ members, classes, orders, onClose, onSuccess }) => {
  const { showToast } = useToast()

  const [formData, setFormData] = useState({
    member_id: '',
    class_id: '',
    order_id: '',
    status: 'active',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // --- Filter Orders based on selected member ---
  const filteredOrders = useMemo(() => {
    if (!formData.member_id) return []
    return orders.filter((o) => o.member_id === Number(formData.member_id))
  }, [orders, formData.member_id])

  // --- Filter Classes for today or future ---
  const filteredClasses = useMemo(() => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return classes.filter((c) => {
      const classDate = new Date(c.date)
      classDate.setHours(0, 0, 0, 0)
      return classDate >= today
    })
  }, [classes])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        member_id: Number(formData.member_id),
        class_id: Number(formData.class_id),
        order_id: Number(formData.order_id),
        status: formData.status,
      }

      const res = await addBookingApi(payload)
      showToast(res.message || 'Booking added successfully', 'success')

      if (onSuccess) onSuccess(res.data)
      onClose()
    } catch (err) {
      console.error(err)
      showToast(err.message || 'Error adding booking', 'danger')
    }
  }

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardBody>
            <CForm onSubmit={handleSubmit}>
              {/* Member */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Member</CInputGroupText>
                <CFormSelect
                  name="member_id"
                  value={formData.member_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Member</option>
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.user?.name}
                    </option>
                  ))}
                </CFormSelect>
              </CInputGroup>

              {/* Class */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Class</CInputGroupText>
                <CFormSelect
                  name="class_id"
                  value={formData.class_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Class</option>
                  {filteredClasses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.date})
                    </option>
                  ))}
                </CFormSelect>
              </CInputGroup>

              {/* Order - only visible if a member is selected */}
              {formData.member_id && (
                <CInputGroup className="mb-3">
                  <CInputGroupText>Order</CInputGroupText>
                  <CFormSelect
                    name="order_id"
                    value={formData.order_id}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Package</option>
                    {filteredOrders.length > 0 ? (
                      filteredOrders.map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.package} Order#{o.id}
                        </option>
                      ))
                    ) : (
                      <option disabled>No Orders Found</option>
                    )}
                  </CFormSelect>
                </CInputGroup>
              )}

              {/* Status */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Status</CInputGroupText>
                <CFormSelect
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  required
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </CFormSelect>
              </CInputGroup>

              <div className="d-flex justify-content-end">
                <CButton color="secondary" onClick={onClose}>
                  Cancel
                </CButton>
                <CButton className="ms-2" color="primary" type="submit">
                  Add Booking
                </CButton>
              </div>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default AddBooking
