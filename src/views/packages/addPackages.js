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
import { addPackageApi } from '../../api/packageApi'
import { useToast } from '../../utils/ToastContext'

const AddPackages = () => {
  const { showToast } = useToast()
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    classes: '',
    duration: '',
    price: '',
    type: '',
    status: true,
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        ...formData,
        classes: Number(formData.classes),
        duration: Number(formData.duration),
        price: Number(formData.price),
      }

      const res = await addPackageApi(payload)
      showToast(res.message, 'success')
      console.log(JSON.stringify(res))
    } catch (err) {
      console.error(err)
      showToast('Error adding package', 'danger')
    }
  }

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardHeader>
            <strong>Add Package</strong>
            <small className="ms-2 text-body-secondary">Fill in Package details</small>
          </CCardHeader>
          <CCardBody>
            <CForm onSubmit={handleSubmit}>
              {/* Name */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Name</CInputGroupText>
                <CFormInput
                  placeholder="Package Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </CInputGroup>

              {/* Description */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Description</CInputGroupText>
                <CFormTextarea
                  placeholder="Package Description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  required
                />
              </CInputGroup>

              {/* Classes */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Classes</CInputGroupText>
                <CFormInput
                  type="number"
                  placeholder="Number of Classes"
                  name="classes"
                  value={formData.classes}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </CInputGroup>

              {/* Duration */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Duration (days)</CInputGroupText>
                <CFormInput
                  type="number"
                  placeholder="Duration in days"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </CInputGroup>

              {/* Price */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Price</CInputGroupText>
                <CFormInput
                  type="number"
                  placeholder="Price"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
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
                  <option value="membership">Membership</option>
                  <option value="class">Class</option>
                  <option value="other">Other</option>
                </CFormSelect>
              </CInputGroup>

              {/* Status */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Status</CInputGroupText>
                <CFormSelect
                  name="status"
                  value={formData.status ? 'true' : 'false'}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value === 'true' })
                  }
                >
                  <option value="true">Active</option>
                  <option value="false">Inactive</option>
                </CFormSelect>
              </CInputGroup>

              <div className="d-grid">
                <CButton color="success" type="submit">
                  Add Package
                </CButton>
              </div>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default AddPackages
