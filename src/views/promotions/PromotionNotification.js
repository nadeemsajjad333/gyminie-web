import { cilCloudUpload, cilPlus, cilTrash } from "@coreui/icons";
import CIcon from "@coreui/icons-react";
import {
    CButton,
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CForm,
    CFormCheck,
    CFormInput,
    CFormLabel,
    CFormSelect,
    CFormTextarea,
    CInputGroup,
    CModal,
    CModalBody,
    CModalFooter,
    CModalHeader,
    CModalTitle,
    CRow,
    CTable,
    CTableBody,
    CTableDataCell,
    CTableHead,
    CTableHeaderCell,
    CTableRow,
} from "@coreui/react";
import React, { useState } from "react";

const PromotionNotifications = React.memo(() => {
    const [visible, setVisible] = useState(false);

    const templates = [
        { id: 1, title: "test title5", description: "test description 5" },
        {
            id: 2,
            title: "Hi {name}, Connect. Train. Transform",
            description:
                "Easily connect with certified trainers and begin your transformation journey with structured programs and real-time feedback.",
        },
        {
            id: 3,
            title: "Hello {name},",
            description: "Package Expiring Soon Reminder: {name}",
        },
    ];

    return (
        <>
            <CRow>
                <CCol xs={12}>
                    <CCard className="mb-4">
                        <CCardHeader>
                            <strong>Add Promotional Messages</strong>
                        </CCardHeader>
                        <CCardBody>
                            {/* Filters Row */}
                            <CRow className="g-3 align-items-end mb-4">
                                <CCol md={3}>
                                    <CFormLabel>Mobile No</CFormLabel>
                                    <CFormInput placeholder="Mobile no" />
                                </CCol>
                                <CCol md={3}>
                                    <CFormLabel>Gender</CFormLabel>
                                    <CFormSelect defaultValue="">
                                        <option value="">All</option>
                                        <option>Male</option>
                                        <option>Female</option>
                                    </CFormSelect>
                                </CCol>
                                <CCol md={3}>
                                    <CFormLabel>Age Range</CFormLabel>
                                    <CInputGroup>
                                        <CFormInput placeholder="Min Age" />
                                        <CFormInput placeholder="Max Age" />
                                    </CInputGroup>
                                </CCol>

                                {/* Target Users Radio Group */}
                                <CCol md={3}>
                                    <CFormLabel>Target Users</CFormLabel>
                                    <div>
                                        <CFormCheck
                                            type="radio"
                                            name="target"
                                            id="targetAll"
                                            label={<span style={{ cursor: "pointer" }}>All Users</span>}
                                            defaultChecked
                                            inline
                                        />
                                        <CFormCheck
                                            type="radio"
                                            name="target"
                                            id="targetSelected"
                                            label={<span style={{ cursor: "pointer" }}>Selected Users</span>}
                                            inline
                                        />
                                        <CFormCheck
                                            type="radio"
                                            name="target"
                                            id="targetOther"
                                            label={<span style={{ cursor: "pointer" }}>Other than Selected Users</span>}
                                            inline
                                        />
                                    </div>
                                </CCol>

                            </CRow>

                            {/* Quick Filters + Send Button */}
                            <CRow className="mb-4 align-items-center">
                                <CCol md={8}>
                                    <CButton color="light" size="sm" className="me-2">Free Session Users</CButton>
                                    <CButton color="light" size="sm" className="me-2">Birthday Users</CButton>
                                    <CButton color="light" size="sm">Weekly Pkg Expiry</CButton>
                                </CCol>
                                <CCol md={4} className="text-end">
                                    <CButton color="primary" onClick={() => setVisible(true)}>
                                        <CIcon icon={cilPlus} className="me-2" />
                                        Send Message
                                    </CButton>
                                </CCol>
                            </CRow>

                            {/* Users Table - Nationality Column Removed */}
                            <CTable hover responsive bordered>
                                <CTableHead color="light">
                                    <CTableRow>
                                        <CTableHeaderCell>Customer ID</CTableHeaderCell>
                                        <CTableHeaderCell>Customer Details</CTableHeaderCell>
                                        <CTableHeaderCell>City</CTableHeaderCell>
                                        <CTableHeaderCell>No of Free Sessions</CTableHeaderCell>
                                        <CTableHeaderCell>Created On</CTableHeaderCell>
                                    </CTableRow>
                                </CTableHead>
                                <CTableBody>
                                    <CTableRow>
                                        <CTableDataCell>1623</CTableDataCell>
                                        <CTableDataCell>
                                            nn (male)<br />
                                            966 554298445<br />
                                            sdssd@gmail.com
                                        </CTableDataCell>
                                        <CTableDataCell>Riyadh</CTableDataCell>
                                        <CTableDataCell>0</CTableDataCell>
                                        <CTableDataCell>2025-12-04 09:38:11</CTableDataCell>
                                    </CTableRow>
                                    <CTableRow>
                                        <CTableDataCell>1620</CTableDataCell>
                                        <CTableDataCell>
                                            Bbbz (male)<br />
                                            966 554298416<br />
                                            bababa@gmail.com
                                        </CTableDataCell>
                                        <CTableDataCell>Riyadh</CTableDataCell>
                                        <CTableDataCell>1</CTableDataCell>
                                        <CTableDataCell>2025-10-27 16:49:33</CTableDataCell>
                                    </CTableRow>
                                    {/* Add more rows as needed */}
                                </CTableBody>
                            </CTable>
                        </CCardBody>
                    </CCard>
                </CCol>
            </CRow>

            {/* Send Message Modal */}
            <CModal size="xl" visible={visible} onClose={() => setVisible(false)} backdrop="static">
                <CModalHeader closeButton>
                    <CModalTitle>Send a Message</CModalTitle>
                </CModalHeader>
                <CModalBody>
                    <CRow>
                        <CCol lg={7}>
                            <CForm>
                                <div className="mb-3">
                                    <CFormLabel>Dynamic Fields</CFormLabel>
                                    <CFormSelect>
                                        <option>Select dynamic field...</option>
                                        <option>{`{name}`}</option>
                                        <option>{`{package_name}`}</option>
                                        <option>{`{expiry_date}`}</option>
                                        <option>{`{free_sessions}`}</option>
                                    </CFormSelect>
                                </div>

                                <div className="mb-3">
                                    <CFormLabel>Title</CFormLabel>
                                    <CFormInput placeholder="Enter message title" />
                                </div>

                                <div className="mb-3">
                                    <CFormLabel>Description</CFormLabel>
                                    <CFormTextarea rows={6} placeholder="Enter message body (use {field} for dynamic content)"></CFormTextarea>
                                </div>

                                <div className="mb-4">
                                    <CFormLabel>Notification Type</CFormLabel><br />
                                    <CFormCheck type="checkbox" label="Device Notification" inline defaultChecked />
                                    <CFormCheck type="checkbox" label="SMS" inline />
                                </div>

                                <CButton color="secondary" className="px-4">
                                    <CIcon icon={cilCloudUpload} className="me-2" />
                                    Upload CSV/TXT File
                                    <small className="d-block opacity-75">Allowed: CSV, TXT only</small>
                                </CButton>
                            </CForm>
                        </CCol>

                        <CCol lg={5}>
                            <CFormLabel className="fw-bold">Notification Templates</CFormLabel>
                            <CTable hover small className="mt-2">
                                <CTableHead color="light">
                                    <CTableRow>
                                        <CTableHeaderCell width="50">#</CTableHeaderCell>
                                        <CTableHeaderCell>Title</CTableHeaderCell>
                                        <CTableHeaderCell>Description</CTableHeaderCell>
                                        <CTableHeaderCell width="50"></CTableHeaderCell>
                                    </CTableRow>
                                </CTableHead>
                                <CTableBody>
                                    {templates.map((t) => (
                                        <CTableRow key={t.id}>
                                            <CTableDataCell>{t.id}</CTableDataCell>
                                            <CTableDataCell><strong>{t.title}</strong></CTableDataCell>
                                            <CTableDataCell className="text-muted small">{t.description}</CTableDataCell>
                                            <CTableDataCell>
                                                <CIcon icon={cilTrash} className="text-danger" style={{ cursor: "pointer" }} />
                                            </CTableDataCell>
                                        </CTableRow>
                                    ))}
                                </CTableBody>
                            </CTable>
                        </CCol>
                    </CRow>
                </CModalBody>
                <CModalFooter>
                    <CButton color="secondary" onClick={() => setVisible(false)}>Close</CButton>
                    <CButton color="primary">Send Message</CButton>
                </CModalFooter>
            </CModal>
        </>
    );
});

export default PromotionNotifications;