import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CForm,
  CFormInput,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import { useState } from 'react'
import { addOrderApi } from '../../api/orderApi'
import { useToast } from '../../utils/ToastContext'

const AddOrder = ({ members, packages, onClose, onSuccess }) => {
  const { showToast } = useToast()
const today = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    member_id: '',
    package_id: '',
    start_date: '',
    status: 'pending',
    payment_status: 'unpaid',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await addOrderApi(formData)
      showToast(res.message || 'Order added successfully', 'success')
      if (onSuccess) onSuccess(res) // notify parent
      onClose() // close modal
    } catch (err) {
      console.error(err)
      showToast(err.message||'Error adding order')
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

              {/* Package */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Package</CInputGroupText>
                <CFormSelect
                  name="package_id"
                  value={formData.package_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Package</option>
                  {packages.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} - {p.price} SAR
                    </option>
                  ))}
                </CFormSelect>
              </CInputGroup>

              {/* Start Date */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Start Date</CInputGroupText>
                <CFormInput
                  type="date"
                  name="start_date"
                  value={formData.start_date}
                  onChange={handleChange}
                  required
                  min={today}
                />
              </CInputGroup>

              {/* Status */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Status</CInputGroupText>
                <CFormSelect
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  required
                >
                  <option value="inactive">Inactive</option>
                  <option value="active">Active</option>
                </CFormSelect>
              </CInputGroup>

              {/* Payment Status */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Payment Status</CInputGroupText>
                <CFormSelect
                  name="payment_status"
                  value={formData.payment_status}
                  onChange={handleChange}
                  required
                >
                  <option value="unpaid">Unpaid</option>
                  <option value="paid">Paid</option>
                </CFormSelect>
              </CInputGroup>

              <div className="d-flex justify-content-end">
                <CButton color="secondary" onClick={onClose}>
                  Cancel
                </CButton>
                <CButton className="ms-2" color="primary" type="submit">
                  Add Order
                </CButton>
              </div>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default AddOrder
