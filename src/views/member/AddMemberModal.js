import { cilEnvelopeClosed, cilHome, cilPhone, cilUser } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import {
    CButton,
    CCard,
    CCardBody,
    CCol,
    CForm,
    CFormInput,
    CFormSelect,
    CFormTextarea,
    CInputGroup,
    CInputGroupText,
    CRow,
} from '@coreui/react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addMember } from '../../slice/memberSlice'
import { useToast } from '../../utils/ToastContext'

const AddMember = ({ onClose, onSuccess }) => {
    const { showToast } = useToast()
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        branch_id: 1, // default branch
        date_of_birth: '',
        gender: '',
        phone_number: '',
        address: '',
        height_cm: '',
        weight_kg: '',
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await dispatch(addMember(formData)).unwrap()
            showToast('Member added successfully', 'success')
            if (onSuccess) onSuccess(); // notify parent
            onClose()
        } catch (err) {
            console.error(err)
            showToast(err.message||'Error adding member')
        }
    }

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

                            {/* Date of Birth */}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>Date of Birth</CInputGroupText>
                                <CFormInput
                                    type="date"
                                    name="date_of_birth"
                                    value={formData.date_of_birth}
                                    onChange={handleChange}
                                    required
                                />
                            </CInputGroup>

                            {/* Gender */}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>Gender</CInputGroupText>
                                <CFormSelect
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                </CFormSelect>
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

                            {/* Address */}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>
                                    <CIcon icon={cilHome} />
                                </CInputGroupText>
                                <CFormTextarea
                                    placeholder="Address"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    rows={2}
                                />
                            </CInputGroup>

                            {/* Height (cm) */}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>Height (cm)</CInputGroupText>
                                <CFormInput
                                    type="number"
                                    name="height_cm"
                                    value={formData.height_cm}
                                    onChange={handleChange}
                                    min="0"
                                    required
                                />
                            </CInputGroup>

                            {/* Weight (kg) */}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>Weight (kg)</CInputGroupText>
                                <CFormInput
                                    type="number"
                                    name="weight_kg"
                                    value={formData.weight_kg}
                                    onChange={handleChange}
                                    min="0"
                                    required
                                />
                            </CInputGroup>

                            <div className="d-flex justify-content-end">
                                <CButton color="secondary" onClick={onClose}>
                                    Cancel
                                </CButton>
                                <CButton className="ms-2" color="primary" type="submit">
                                    Add Member
                                </CButton>
                            </div>
                        </CForm>
                    </CCardBody>
                </CCard>
            </CCol>
        </CRow>
    )
}

export default AddMember
