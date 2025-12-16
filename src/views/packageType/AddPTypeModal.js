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
import { FaTags } from 'react-icons/fa'
import { addTypeApi } from '../../api/typeApi'
import { useToast } from '../../utils/ToastContext'

const AddPackageTypeModal = () => {
  const { showToast } = useToast()
  const [visible, setVisible] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    status: 'true', // default active
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        title: formData.title,
        status: formData.status === 'true',
      }

      await addTypeApi(payload)
      showToast('Package Type Added Successfully!', 'success')
      setVisible(false)
      setFormData({ title: '', status: 'true' })
    } catch (err) {
      console.error(err)
      showToast(err.message || 'Error adding Package Type', 'error')
    }
  }

  return (
    <>
      {/* Button to open modal */}
      <CButton color="primary" onClick={() => setVisible(true)}>
        <FaTags /> Add Package Type
      </CButton>

      {/* Modal */}
      <CModal visible={visible} onClose={() => setVisible(false)} alignment="center">
        <CModalHeader closeButton>
          <CModalTitle>Add Package Type</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CForm onSubmit={handleSubmit}>
            {/* Title */}
            <CFormInput
              className="mb-3"
              placeholder="Type Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />

            {/* Title Arabic*/}
            <CFormInput
              className="mb-3"
              placeholder="Type Title (Arabic)"
              name="title"
              // value={formData.title}
              // onChange={handleChange}
              required
            />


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
                Save Type
              </CButton>
            </CModalFooter>
          </CForm>
        </CModalBody>
      </CModal>
    </>
  )
}

export default AddPackageTypeModal
