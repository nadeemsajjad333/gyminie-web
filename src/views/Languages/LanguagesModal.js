// src/components/LanguagesModal.js
import {
    CButton,
    CForm,
    CFormInput,
    CFormLabel,
    CFormTextarea,
    CModal,
    CModalBody,
    CModalFooter,
    CModalHeader,
    CModalTitle,
} from '@coreui/react'
import { useState } from 'react'

const LanguagesModal = ({ visible, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    translation_key: '',
    en: '',
    ar: '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    if (!formData.translation_key || !formData.en || !formData.ar) {
      alert('Please fill all fields')
      return
    }
    onSave(formData)
    setFormData({ translation_key: '', en: '', ar: '' })
    onClose()
  }

  return (
    <CModal visible={visible} onClose={onClose} alignment="center">
      <CModalHeader>
        <CModalTitle>Add New Translation</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <CForm>
          <div className="mb-3">
            <CFormLabel>Translation Key</CFormLabel>
            <CFormInput
              name="translation_key"
              placeholder="e.g. booked_class.confirm_message"
              value={formData.translation_key}
              onChange={handleChange}
            />
          </div>
          <div className="mb-3">
            <CFormLabel>English (EN)</CFormLabel>
            <CFormTextarea
              name="en"
              rows={3}
              placeholder="English text..."
              value={formData.en}
              onChange={handleChange}
            />
          </div>
          <div className="mb-3">
            <CFormLabel>Arabic (AR)</CFormLabel>
            <CFormTextarea
              name="ar"
              rows={3}
              placeholder="النص بالعربية..."
              dir="rtl"
              value={formData.ar}
              onChange={handleChange}
            />
          </div>
        </CForm>
      </CModalBody>
      <CModalFooter>
        <CButton color="secondary" onClick={onClose}>
          Cancel
        </CButton>
        <CButton color="primary" onClick={handleSubmit}>
          Save Translation
        </CButton>
      </CModalFooter>
    </CModal>
  )
}

export default LanguagesModal