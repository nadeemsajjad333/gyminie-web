// src/components/SchedulerModals.jsx
import React from 'react'
import {
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CButton,
  CCard,
  CCardBody,
} from '@coreui/react'
import { FaChalkboardTeacher, FaCalendarAlt } from 'react-icons/fa'
import { CFormInput } from '@coreui/react'

export const CategorySelectModal = ({ visible, onClose, onSelect }) => {
  return (
    <CModal visible={visible} onClose={onClose}>
      <CModalHeader>
        <CModalTitle>Select Event Type</CModalTitle>
      </CModalHeader>
      <CModalBody className="d-flex justify-content-around">
        <CCard
          className="text-center"
          style={{ width: '45%', cursor: 'pointer' }}
          onClick={() => onSelect('class')}
        >
          <CCardBody>
            <FaChalkboardTeacher size={40} className="mb-2" />
            <h6>Class</h6>
          </CCardBody>
        </CCard>

        <CCard
          className="text-center"
          style={{ width: '45%', cursor: 'pointer' }}
          onClick={() => onSelect('event')}
        >
          <CCardBody>
            <FaCalendarAlt size={40} className="mb-2" />
            <h6>Event</h6>
          </CCardBody>
        </CCard>
      </CModalBody>
      <CModalFooter>
        <CButton color="secondary" onClick={onClose}>
          Cancel
        </CButton>
      </CModalFooter>
    </CModal>
  )
}

export const AddEventModal = ({ visible, onClose, onAdd, title, setTitle }) => (
  <CModal visible={visible} onClose={onClose}>
    <CModalHeader>
      <CModalTitle>Add New Event</CModalTitle>
    </CModalHeader>
    <CModalBody>
      <CFormInput
        placeholder="Enter event title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
    </CModalBody>
    <CModalFooter>
      <CButton color="secondary" onClick={onClose}>
        Cancel
      </CButton>
      <CButton color="primary" onClick={onAdd}>
        Add Event
      </CButton>
    </CModalFooter>
  </CModal>
)

export const DeleteModal = ({ visible, onClose, onDelete, selectedEvent }) => (
  <CModal visible={visible} onClose={onClose}>
    <CModalHeader>
      <CModalTitle>Delete Event</CModalTitle>
    </CModalHeader>
    <CModalBody>
      Are you sure you want to delete "<b>{selectedEvent?.title}</b>"?
    </CModalBody>
    <CModalFooter>
      <CButton color="secondary" onClick={onClose}>
        Cancel
      </CButton>
      <CButton color="danger" onClick={onDelete}>
        Delete
      </CButton>
    </CModalFooter>
  </CModal>
)


export const ClassDetailsModal = ({ visible, onClose, selectedEvent }) => {
  if (!selectedEvent) return null

  const classData = selectedEvent.extendedProps.classData

  return (
    <CModal visible={visible} onClose={onClose} size="lg">
      <CModalHeader>
        <CModalTitle>{selectedEvent.title}</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <p><strong>Description:</strong> {classData?.description || 'N/A'}</p>
        <p><strong>Trainer:</strong> {classData?.trainer?.user?.name || 'N/A'}</p>
        <p><strong>Specialization:</strong> {classData?.trainer?.specialization || 'N/A'}</p>
        <p><strong>Slots:</strong> {classData?.slots}</p>
        <p><strong>Date:</strong> {classData?.date}</p>
        <p><strong>Start:</strong> {classData?.start_time}</p>
        <p><strong>Duration:</strong> {classData?.duration} minutes</p>
      </CModalBody>
      <CModalFooter>
        <CButton color="secondary" onClick={onClose}>Close</CButton>
      </CModalFooter>
    </CModal>
  )
}
