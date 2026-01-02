import { CCard, CCardBody, CCardHeader, CModal, CModalBody, CModalHeader, CModalTitle } from '@coreui/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import FullCalendar from '@fullcalendar/react'
import timeGridPlugin from '@fullcalendar/timegrid'
import { useEffect, useState } from 'react'
import { getClassesListApi } from '../../api/classesApi'
import "../../scss/Scheduler.css"
import AddClass from '../../views/class/AddClassModal'
import {
  AddEventModal,
  CategorySelectModal,
  ClassDetailsModal
} from './SchedulerModals'

const Scheduler = () => {
  const [events, setEvents] = useState([])
  const [selectedInfo, setSelectedInfo] = useState(null)
  const [selectedEvent, setSelectedEvent] = useState(null)

  const [showCategoryModal, setShowCategoryModal] = useState(false)
  const [showEventModal, setShowEventModal] = useState(false)
  const [showClassModal, setShowClassModal] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState(false)

  const [newEventTitle, setNewEventTitle] = useState('')

  let eventGuid = 0
  const createEventId = () => String(eventGuid++)

  // 🔹 Fetch Classes from API
  const fetchClasses = async () => {
    try {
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
          classData: cls, // Attach full class data here
        }
      })

      setEvents(classEvents)
    } catch (error) {
      console.error('Failed to fetch classes:', error)
    }
  }

  useEffect(() => {
    fetchClasses()
  }, [])

  // 🔹 Add Event Handler
  const handleAddEvent = () => {
    if (!newEventTitle.trim()) return
    const newEvent = {
      id: createEventId(),
      title: newEventTitle,
      start: selectedInfo.startStr,
      end: selectedInfo.endStr,
      allDay: selectedInfo.allDay,
    }
    setEvents((prev) => [...prev, newEvent])
    setShowEventModal(false)
    setShowCategoryModal(false)
    setNewEventTitle('')
  }

  const handleDateSelect = (info) => {
    setSelectedInfo(info)
    setShowCategoryModal(true)
  }


  const handleEventClick = (info) => {
    setSelectedEvent(info.event)
    setShowDetailsModal(true)
  }


  const handleCategorySelect = (type) => {
    setShowCategoryModal(false)
    if (type === 'event') setShowEventModal(true)
    if (type === 'class') setShowClassModal(true)
  }

  // 🔹 Success callback when class is added
  const handleClassAdded = async () => {
    setShowClassModal(false)
    await fetchClasses() // refresh events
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

      <CategorySelectModal
        visible={showCategoryModal}
        onClose={() => setShowCategoryModal(false)}
        onSelect={handleCategorySelect}
      />

      <AddEventModal
        visible={showEventModal}
        onClose={() => setShowEventModal(false)}
        onAdd={handleAddEvent}
        title={newEventTitle}
        setTitle={setNewEventTitle}
      />

      {/* 🔹 Replaced AddClassModal with actual AddClass form in modal */}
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

      <ClassDetailsModal
        visible={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        selectedEvent={selectedEvent}
      />
    </>
  )
}

export default Scheduler
