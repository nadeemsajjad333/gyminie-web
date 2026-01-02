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
  CSpinner,
} from '@coreui/react'
import { useState } from 'react'
import { addTranslationApi } from '../../api/translationsapi'
import { useToast } from '../../utils/ToastContext'

const LanguagesModal = ({ visible, onClose, selectedModule, onSuccess }) => {
  const { showToast } = useToast()
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    translation_key: '',
    translation_en_value: '',
    translation_ar_value: '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
  if (!formData.translation_key.trim() || !formData.translation_en_value.trim() || !formData.translation_ar_value.trim()) {
    showToast('Please fill all fields', 'warning')
    return
  }

  if (!selectedModule?.id) {
    showToast('No module selected', 'error')
    return
  }

  setLoading(true)
  try {
    await addTranslationApi({
      module_id: selectedModule.id,
      translation_key: formData.translation_key.trim(),
      translation_en_value: formData.translation_en_value.trim(),
      translation_ar_value: formData.translation_ar_value.trim(),
    })

    showToast('Translation added successfully!', 'success')
    onSuccess?.()           // ← call this to refetch list later
    setFormData({ translation_key: '', translation_en_value: '', translation_ar_value: '' })
    onClose()
  } catch (err) {
    const msg = err?.message || 'Failed to save translation'
    showToast(msg, 'error')
  } finally {
    setLoading(false)
  }
}

  return (
    <CModal visible={visible} onClose={onClose} alignment="center" size="lg">
      <CModalHeader closeButton>
        <CModalTitle>Add New Translation</CModalTitle>
      </CModalHeader>
      <CModalBody>
        {selectedModule && (
          <div className="mb-3 p-3 bg-light rounded border-start border-primary border-4">
            <strong>Module:</strong> {selectedModule.name} <code>({selectedModule.module_key})</code>
          </div>
        )}

        <CForm>
          <div className="mb-3">
            <CFormLabel>Translation Key *</CFormLabel>
            <CFormInput
              name="translation_key"
              placeholder="e.g. success_message, welcome_title"
              value={formData.translation_key}
              onChange={handleChange}
              disabled={loading}
            />
            <small className="text-muted">
              Full key will be: <code>{selectedModule?.module_key}.{formData.translation_key || '...'}</code>
            </small>
          </div>

          <div className="mb-3">
            <CFormLabel>English (EN) *</CFormLabel>
            <CFormTextarea
              name="translation_en_value"
              rows={3}
              placeholder="Enter English text..."
              value={formData.translation_en_value}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          <div className="mb-3">
            <CFormLabel>Arabic (AR) *</CFormLabel>
            <CFormTextarea
              name="translation_ar_value"
              rows={3}
              placeholder="أدخل النص بالعربية..."
              dir="rtl"
              className="text-end"
              value={formData.translation_ar_value}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
        </CForm>
      </CModalBody>

      <CModalFooter>
        <CButton color="secondary" onClick={onClose} disabled={loading}>
          Cancel
        </CButton>
        <CButton color="primary" onClick={handleSubmit} disabled={loading}>
          {loading ? (
            <>
              <CSpinner size="sm" className="me-2" />
              Saving...
            </>
          ) : (
            'Save Translation'
          )}
        </CButton>
      </CModalFooter>
    </CModal>
  )
}

export default LanguagesModal