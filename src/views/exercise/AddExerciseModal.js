import {
  CButton,
  CForm,
  CFormInput,
  CFormSelect,
  CFormSwitch,
  CFormTextarea,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
} from '@coreui/react'
import { useEffect, useState } from 'react'
import { FaDumbbell } from 'react-icons/fa'
import { addExerciseApi } from '../../api/exerciseApi'
import { getGroupListApi } from '../../api/groupApi'
import { useToast } from '../../utils/ToastContext'

const AddExerciseModal = () => {
  const { showToast } = useToast()
  const [visible, setVisible] = useState(false)
  const [groups, setGroups] = useState([])
  const [loadingGroups, setLoadingGroups] = useState(false)

  const [formData, setFormData] = useState({
    group_id: '',
    name: '',
    description: '',
    visibility: 'public',
    status: false,
    amount: '',
    points: '',
    duration: '',
  })

  // Fetch group list for dropdown
  useEffect(() => {
    const fetchGroups = async () => {
      try {
        setLoadingGroups(true)
        const res = await getGroupListApi()
        const filter = res.filter((r) => r.type === "exercises")
        console.log();
        setGroups(filter || [])
      } catch (err) {
        console.error(err)
        showToast('Failed to load groups', 'danger')
      } finally {
        setLoadingGroups(false)
      }
    }

    if (visible) fetchGroups()
  }, [visible, showToast])

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  // Handle switch toggle for status
  const handleStatusChange = (e) => {
    setFormData({ ...formData, status: e.target.checked })
  }

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        ...formData,
        group_id: Number(formData.group_id), // ensure group_id is number
        amount: Number(formData.amount),
        points: Number(formData.points),
        duration: Number(formData.duration),
      }
      await addExerciseApi(payload)
      showToast('Exercise Added Successfully!!', 'success')
      setVisible(false)
      setFormData({
        group_id: '',
        name: '',
        description: '',
        visibility: 'public',
        status: false,
        amount: '',
        points: '',
        duration: '',
      })
    } catch (err) {
      console.error(err)
      showToast('Error adding exercise', 'danger')
    }
  }

  return (
    <>
      {/* Button to open modal */}
      <CButton color="primary" variant="outline" onClick={() => setVisible(true)}>
        <FaDumbbell /> Add Exercise
      </CButton>

      {/* Modal */}
      <CModal visible={visible} onClose={() => setVisible(false)} alignment="center">
        <CModalHeader closeButton>
          <CModalTitle>Add Exercise</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CForm onSubmit={handleSubmit}>
            {/* Group Select */}
            <CFormSelect
              className="mb-3"
              name="group_id"
              value={formData.group_id}
              onChange={handleChange}
              required
              disabled={loadingGroups}
            >
              <option value="">Select Group</option>
              {loadingGroups ? (
                <option>Loading groups...</option>
              ) : (
                groups.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.title}
                  </option>
                ))
              )}
            </CFormSelect>

            {/* Name */}
            <CFormInput
              className="mb-3"
              placeholder="Exercise Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />

              {/* Name Arabic */}
            <CFormInput
              className="mb-3"
              placeholder="Exercise Name (Arabic)"
              name="name"
              // value={formData.name}
              // onChange={handleChange}
              required
            />

            {/* Description */}
            <CFormTextarea
              className="mb-3"
              placeholder="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={2}
              required
            />

            {/* Description Arabic */}
            <CFormTextarea
              className="mb-3"
              placeholder="Description (Arabic)"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={2}
              required
            />

            {/* Visibility */}
            <CFormSelect
              className="mb-3"
              name="visibility"
              value={formData.visibility}
              onChange={handleChange}
              required
            >
              <option value="public">Public</option>
              <option value="private">Private</option>
            </CFormSelect>

            {/* Status */}
            <div className="mb-3">
              <CFormSwitch
                id="statusSwitch"
                label={!formData.status ? "Inactive": "Active"}
                checked={formData.status}
                onChange={handleStatusChange}
              />
            </div>

            {/* Amount */}
            <CFormInput
              className="mb-3"
              type="number"
              placeholder="Amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              required
            />

            {/* Points */}
            <CFormInput
              className="mb-3"
              type="number"
              placeholder="Points"
              name="points"
              value={formData.points}
              onChange={handleChange}
              required
            />

            {/* Duration */}
            <CFormInput
              className="mb-3"
              type="number"
              placeholder="Duration (in minutes)"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              required
            />

            <CModalFooter>
              <CButton color="secondary" onClick={() => setVisible(false)}>
                Cancel
              </CButton>
              <CButton color="primary" type="submit">
                Save Exercise
              </CButton>
            </CModalFooter>
          </CForm>
        </CModalBody>
      </CModal>
    </>
  )
}

export default AddExerciseModal
