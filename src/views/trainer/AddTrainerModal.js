import React, { useState } from 'react'
import {
  CButton,
  CCard,
  CCardBody,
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
import { cilUser, cilPhone, cilEnvelopeClosed } from '@coreui/icons'
import { addTrainerApi } from '../../api/trainerApi'
import { useToast } from '../../utils/ToastContext'

const AddTrainer = ({ onClose, onSuccess }) => {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    specialization: '',
    experience_years: '',
    phone_number: '',
    bio: '',
  });

  const specializations = [
    'Strength Training',
    'Cardio Fitness',
    'Yoga',
    'CrossFit',
    'Weightlifting',
    'Pilates',
    'Zumba',
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await addTrainerApi(formData);
      showToast(res.message, 'success'); // "Trainer added successfully"
      console.log(JSON.stringify(res))
      if (onSuccess) onSuccess(res); // notify parent
      onClose()
    } catch (err) {
      console.error(err);
      showToast(err.message || 'Error adding trainer', 'danger')
    }
  };

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardBody>
            <CForm onSubmit={handleSubmit}>
              {/* Name */}
              <CInputGroup className="mb-3">
                <CInputGroupText>
                  <CIcon icon={cilUser} />
                </CInputGroupText>
                <CFormInput
                  placeholder="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </CInputGroup>

              {/* Email */}
              <CInputGroup className="mb-3">
                <CInputGroupText>
                  <CIcon icon={cilEnvelopeClosed} />
                </CInputGroupText>
                <CFormInput
                  type="email"
                  placeholder="Email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </CInputGroup>

              {/* Phone */}
              <CInputGroup className="mb-3">
                <CInputGroupText>
                  <CIcon icon={cilPhone} />
                </CInputGroupText>
                <CFormInput
                  placeholder="Phone Number"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleChange}
                />
              </CInputGroup>

              {/* Experience Years */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Years</CInputGroupText>
                <CFormInput
                  type="number"
                  placeholder="Experience in Years"
                  name="experience_years"
                  value={formData.experience_years}
                  onChange={handleChange}
                  min="0"
                  required
                />
              </CInputGroup>

              {/* Specialization */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Specialization</CInputGroupText>
                <CFormSelect
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select specialization</option>
                  {specializations.map((spec, idx) => (
                    <option key={idx} value={spec}>
                      {spec}
                    </option>
                  ))}
                </CFormSelect>
              </CInputGroup>

              {/* Bio */}
              <CInputGroup className="mb-3">
                <CFormTextarea
                  placeholder="Trainer Bio"
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows={4}
                />
              </CInputGroup>

              <div className="d-flex justify-content-end">
                <CButton color="secondary" onClick={onClose}>
                  Cancel
                </CButton>
                <CButton className="ms-2" color="primary" type="submit">
                  Add Trainer
                </CButton>
              </div>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default AddTrainer
