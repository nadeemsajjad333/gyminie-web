// src/views/languages/LanguagesList.js
import { cilPencil, cilPlus } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import {
    CButton,
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CFormInput,
    CFormSelect,
    CRow,
    CTable,
    CTableBody,
    CTableDataCell,
    CTableHead,
    CTableHeaderCell,
    CTableRow
} from '@coreui/react'
import { useState } from 'react'
import LanguagesModal from './LanguagesModal'

const pages = [
  { value: '', label: 'Select Page' },
  { value: 'booking', label: 'Booking' },
  { value: 'member', label: 'Member' },
  { value: 'trainer', label: 'Trainer' },
  { value: 'dashboard', label: 'Dashboard' },
  { value: 'package', label: 'Packages' },
  { value: 'class', label: 'Classes' },
]

const LanguagesList = () => {
  const [selectedPage, setSelectedPage] = useState('')
  const [modalVisible, setModalVisible] = useState(false)
  const [translations, setTranslations] = useState([
    {
      key: 'booked_class.confirm_message',
      en: 'Do you want to book this class?',
      ar: 'هل تريد حجز هذا الفصل؟',
    },
    {
      key: 'common.save',
      en: 'Save',
      ar: 'حفظ',
    },
    {
      key: 'member.welcome',
      en: 'Welcome back!',
      ar: 'مرحباً بعودتك!',
    },
  ])

  const [editItem, setEditItem] = useState(null)
  const [editValues, setEditValues] = useState({ en: '', ar: '' })

  const handleSaveTranslation = (data) => {
    if (selectedPage) {
      setTranslations([...translations, data])
    } else {
      alert('Please select a page first!')
    }
  }

  const handleUpdate = (key) => {
    setTranslations(translations.map(t =>
      t.key === key ? { ...t, en: editValues.en, ar: editValues.ar } : t
    ))
    setEditItem(null)
  }

  const filteredTranslations = selectedPage
    ? translations.filter(t => t.key.startsWith(selectedPage + '.'))
    : translations

  return (
    <>
      <CRow>
        <CCol xs={12}>
          <CCard className="mb-4">
            <CCardHeader className="d-flex justify-content-between align-items-center">
              <strong>Translations</strong>
              <CButton color="primary" onClick={() => setModalVisible(true)}>
                <CIcon icon={cilPlus} className="me-2" />
                Add Translation
              </CButton>
            </CCardHeader>
            <CCardBody>
              {/* Page Selector */}
              <CRow className="mb-4">
                <CCol md={6}>
                  <CFormSelect
                    value={selectedPage}
                    onChange={(e) => setSelectedPage(e.target.value)}
                  >
                    {pages.map(p => (
                      <option key={p.value} value={p.value}>{p.label}</option>
                    ))}
                  </CFormSelect>
                </CCol>
              </CRow>

              {/* Table */}
              <CTable hover responsive bordered>
                <CTableHead color="light">
                  <CTableRow>
                    <CTableHeaderCell width="30%">Variable (Key)</CTableHeaderCell>
                    <CTableHeaderCell width="30%">English (EN)</CTableHeaderCell>
                    <CTableHeaderCell width="30%">Arabic (AR)</CTableHeaderCell>
                    <CTableHeaderCell width="10%">Action</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {filteredTranslations.length === 0 ? (
                    <CTableRow>
                      <CTableDataCell colSpan={4} className="text-center">
                        {selectedPage ? 'No translations found for this page' : 'Please select a page'}
                      </CTableDataCell>
                    </CTableRow>
                  ) : (
                    filteredTranslations.map((t) => (
                      <CTableRow key={t.key}>
                        <CTableDataCell>
                          <code>{t.key}</code>
                        </CTableDataCell>

                        {editItem === t.key ? (
                          <>
                            <CTableDataCell>
                              <CFormInput
                                defaultValue={t.en}
                                onChange={(e) => setEditValues({ ...editValues, en: e.target.value })}
                              />
                            </CTableDataCell>
                            <CTableDataCell>
                              <CFormInput
                                defaultValue={t.ar}
                                dir="rtl"
                                onChange={(e) => setEditValues({ ...editValues, ar: e.target.value })}
                              />
                            </CTableDataCell>
                            <CTableDataCell>
                              <CButton size="sm" color="success" onClick={() => handleUpdate(t.key)}>
                                Save
                              </CButton>
                              <CButton size="sm" color="secondary" className="ms-2" onClick={() => setEditItem(null)}>
                                Cancel
                              </CButton>
                            </CTableDataCell>
                          </>
                        ) : (
                          <>
                            <CTableDataCell>{t.en}</CTableDataCell>
                            <CTableDataCell dir="rtl">{t.ar}</CTableDataCell>
                            <CTableDataCell>
                              <CButton
                                size="sm"
                                color="warning"
                                onClick={() => {
                                  setEditItem(t.key)
                                  setEditValues({ en: t.en, ar: t.ar })
                                }}
                              >
                                <CIcon icon={cilPencil} />
                              </CButton>
                            </CTableDataCell>
                          </>
                        )}
                      </CTableRow>
                    ))
                  )}
                </CTableBody>
              </CTable>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* Modal */}
      <LanguagesModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSaveTranslation}
      />
    </>
  )
}

export default LanguagesList