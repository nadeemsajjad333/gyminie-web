import {
  CCard,
  CCardBody,
  CCardHeader,
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CSpinner,
} from '@coreui/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import FullCalendar from '@fullcalendar/react'
import timeGridPlugin from '@fullcalendar/timegrid'
import { useEffect, useState } from 'react'
import { getClassesListApi } from '../../api/classesApi'
import "../../scss/Scheduler.css"
import AddClass from '../../views/class/AddClassModal'
import { ClassDetailsModal } from './SchedulerModals'

const Scheduler = () => {
  const [events, setEvents] = useState([])
  const [selectedInfo, setSelectedInfo] = useState(null)
  const [selectedEvent, setSelectedEvent] = useState(null)

  const [showClassModal, setShowClassModal] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [loading, setLoading] = useState(true)

  let eventGuid = 0
  const createEventId = () => String(eventGuid++)

  // 🔹 Fetch classes from API
  const fetchClasses = async () => {
    try {
      setLoading(true)
      const response = await getClassesListApi()
      const classEvents = response.map((cls) => {
        const start = `${cls.date}T${cls.start_time}`
        const end = new Date(new Date(start).getTime() + cls.duration * 60000).toISOString()

        return {
          id: `class-${cls.id}`,
          title: `Class: ${cls.name} (${cls?.trainer?.user?.name || ''})`,
          start,
          end,
          allDay: false,
          backgroundColor: '#4e73df',
          classData: cls,
        }
      })

      setEvents(classEvents)
    } catch (error) {
      console.error('Failed to fetch classes:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchClasses()
  }, [])

  // 🔹 When a date is clicked, open Add Class modal
  const handleDateSelect = (info) => {
    setSelectedInfo(info)
    setShowClassModal(true)
  }

  // 🔹 When an existing event is clicked, show details
  const handleEventClick = (info) => {
    setSelectedEvent(info.event)
    setShowDetailsModal(true)
  }

  // 🔹 Refresh classes after a new class is added
  const handleClassAdded = async () => {
    setShowClassModal(false)
    await fetchClasses()
  }

  // 🔹 Loader while fetching data
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <CSpinner color="primary" style={{ width: '3rem', height: '3rem' }} />
      </div>
    )
  }

  return (
    <>
      <CCard>
        <CCardHeader className='fw-bold'>Scheduler</CCardHeader>
        <CCardBody>
          <FullCalendar
            nowIndicator
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            initialView="dayGridMonth"
            headerToolbar={{
              left: 'prev,next today',
              center: 'title',
              right: 'dayGridMonth,timeGridWeek,timeGridDay',
            }}
            selectable
            editable
            events={events}
            select={handleDateSelect}
            eventClick={handleEventClick}
            dayMaxEvents
            height="auto"
          />
        </CCardBody>
      </CCard>

      {/* Add Class Modal */}
      <CModal
        visible={showClassModal}
        onClose={() => setShowClassModal(false)}
        size="lg"
      >
        <CModalHeader>
          <CModalTitle>Add Class</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <AddClass
            onClose={() => setShowClassModal(false)}
            onSuccess={handleClassAdded}
          />
        </CModalBody>
      </CModal>

      {/* Class Details Modal */}
      <ClassDetailsModal
        visible={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        selectedEvent={selectedEvent}
      />
    </>
  )
}

export default Scheduler
