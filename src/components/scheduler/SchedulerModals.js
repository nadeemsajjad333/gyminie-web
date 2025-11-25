// src/components/SchedulerModals.jsx
import {
  CButton,
  CCard,
  CCardBody,
  CFormInput,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
} from '@coreui/react';
import { FaCalendarAlt, FaChalkboardTeacher } from 'react-icons/fa';

const BASE_URL = "https://dev-api.gyminine.com/storage/";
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
  if (!selectedEvent) return null;

  const classData = selectedEvent.extendedProps.classData;

  const imageUrl = classData?.image 
    ? `${BASE_URL}${classData.image}` 
    : null;

  return (
    <CModal visible={visible} onClose={onClose} size="lg">
      <CModalHeader>
        <CModalTitle>{selectedEvent.title}</CModalTitle>
      </CModalHeader>

      <CModalBody>
        {/* IMAGE SECTION */}
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <img
            src={
              imageUrl ||
              "https://via.placeholder.com/600x300?text=No+Image+Available"
            }
            alt="Class"
            style={{
              width: "100%",
              maxHeight: 300,
              objectFit: "cover",
              borderRadius: 10,
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            }}
          />
        </div>

        {/* INFO GRID */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "15px",
            fontSize: "15px",
          }}
        >
          <p><strong>Description:</strong> {classData?.description || "N/A"}</p>
          <p><strong>Trainer:</strong> {classData?.trainer?.user?.name || "N/A"}</p>
          <p><strong>Specialization:</strong> {classData?.trainer?.specialization || "N/A"}</p>
          <p><strong>Experience:</strong> {classData?.trainer?.experience_years} years</p>
          <p><strong>Slots:</strong> {classData?.slots}</p>
          <p><strong>Duration:</strong> {classData?.duration} min</p>
          <p><strong>Date:</strong> {classData?.date}</p>
          <p><strong>Start Time:</strong> {classData?.start_time}</p>
        </div>

        {/* TRAINER BIO SECTION */}
        {classData?.trainer?.bio && (
          <div
            style={{
              marginTop: 20,
              padding: "12px 15px",
              background: "#f8f9fa",
              borderRadius: 10,
            }}
          >
            <strong>Trainer Bio:</strong>
            <p style={{ marginTop: 5 }}>{classData.trainer.bio}</p>
          </div>
        )}
      </CModalBody>

      <CModalFooter>
        <CButton color="secondary" onClick={onClose}>
          Close
        </CButton>
      </CModalFooter>
    </CModal>
  );
};
