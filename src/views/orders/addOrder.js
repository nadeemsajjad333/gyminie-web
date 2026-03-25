import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CForm,
  CFormInput,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import { useEffect, useState } from 'react'
import { getMemberListApi } from '../../api/memberApi'
import { addOrderApi } from '../../api/orderApi'
import { getPackageListApi } from '../../api/packageApi'
import { getTrainerListApi } from '../../api/trainerApi'
import { useToast } from '../../utils/ToastContext'

const AddOrder = () => {
  const { showToast } = useToast()

  const [members, setMembers] = useState([])
  const [packages, setPackages] = useState([])
  console.log("packages:", JSON.stringify(packages));
  const [trainers, setTrainers] = useState([])

  const [formData, setFormData] = useState({
    member_id: '',
    package_id: '',
    trainer_id: '',
    order_date: '',
    start_date: '',
    status: 'pending',
    payment_status: 'unpaid',
  })

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
          const res1 = await getMemberListApi()
          const res2 = await getPackageListApi()
          const res3 = await getTrainerListApi()

          console.log(res1.data)
          setMembers(res1.data)
          
          console.log(res2)
          setPackages(res2)
          
          console.log(res3.data)
          setTrainers(res3.data)

      } catch (err) {
        console.error(err)
        showToast('Failed to fetch dropdown data')
      }
    }

    fetchData()
  }, [showToast])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await addOrderApi(formData)
      showToast(res.message || 'Order added successfully', 'success')
      console.log('Order Response:', res)
    } catch (err) {
      console.error(err)
      showToast('Error adding order')
    }
  }

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardHeader>
            <strong>Add Order</strong>
            <small className="ms-2 text-body-secondary">Fill in Order details</small>
          </CCardHeader>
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
                      {m.user.name}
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

              {/* Trainer */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Trainer</CInputGroupText>
                <CFormSelect
                  name="trainer_id"
                  value={formData.trainer_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Trainer</option>
                  {trainers.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.user.name}
                    </option>
                  ))}
                </CFormSelect>
              </CInputGroup>

              {/* Order Date */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Order Date</CInputGroupText>
                <CFormInput
                  type="date"
                  name="order_date"
                  value={formData.order_date}
                  onChange={handleChange}
                  required
                />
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
                  <option value="pending">Pending</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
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

              <div className="d-grid">
                <CButton color="success" type="submit">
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
