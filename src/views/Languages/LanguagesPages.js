// views/languages/LanguagesPages.jsx
import { cilLanguage, cilPlus } from "@coreui/icons";
import CIcon from "@coreui/icons-react";
import {
    CBadge,
    CButton,
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CRow,
    CSpinner,
    CTable,
    CTableBody,
    CTableDataCell,
    CTableHead,
    CTableHeaderCell,
    CTableRow,
} from "@coreui/react";
import React, { useEffect, useState } from "react";
import { addLanguagePageApi, getPagesListApi } from "../../api/translationsapi";
import { useToast } from "../../utils/ToastContext";
import AddPageModuleModal from "./AddPageModuleModal";

const LanguagesPages = React.memo(() => {
    const { showToast } = useToast();

    const [visible, setVisible] = useState(false);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        module_key: "",
        name: "",
    });

    const [modules, setModules] = useState([]);

    const fetchModules = async () => {
        setLoading(true);
        try {
            const res = await getPagesListApi();
            setModules(res);
        } catch (err) {
            showToast("Failed to load translation modules", "danger");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchModules();
    }, []);

    const handleSubmit = async () => {
        if (!formData.module_key.trim() || !formData.name.trim()) return;

        setSubmitting(true);
        try {
            const payload = {
                module_key: formData.module_key.trim(),
                name: formData.name.trim(),
            };

            await addLanguagePageApi(payload);

            showToast(`"${formData.name}" added successfully!`, "success");

            await fetchModules();

            setFormData({ module_key: "", name: "" });
            setVisible(false);
        } catch (err) {
            const msg = err?.message || "Failed to add module";
            showToast(msg, "danger");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <>
            <CRow>
                <CCol xs={12}>
                    <CCard className="border-0 shadow-sm mb-5">
                        <CCardHeader className="bg-white border-0 d-flex justify-content-between align-items-center py-4">
                            <div>
                                <h3 className="mb-1 d-flex align-items-center gap-3">
                                    <CIcon icon={cilLanguage} size="xl" className="text-primary" />
                                    <strong>Translation Modules</strong>
                                </h3>
                                <small className="text-muted">
                                    Create modules to organize translations (e.g., dashboard, trainer, member)
                                </small>
                            </div>



                            <CCol className="d-flex justify-content-end">
                                <CButton color="primary" variant="outline" onClick={() => setVisible(true)} >

                                    <CIcon icon={cilPlus} className="me-2" />
                                    Add Module
                                </CButton>
                            </CCol>
                        </CCardHeader>

                        <CCardBody>
                            {loading ? (
                                <div className="text-center py-5">
                                    <CSpinner color="primary" />
                                </div>
                            ) : modules.length === 0 ? (
                                <div className="text-center py-5">
                                    <CIcon icon={cilLanguage} size="xxl" className="text-muted mb-3 opacity-50" />
                                    <h5 className="text-muted">No modules yet</h5>
                                    <p className="text-muted">
                                        Click "Add Module" to create your first translation section
                                    </p>
                                </div>
                            ) : (
                                <CTable hover responsive bordered className="table-align-middle">
                                    <CTableHead color="light">
                                        <CTableRow>
                                            <CTableHeaderCell width="80">#</CTableHeaderCell>
                                            <CTableHeaderCell>Module Key</CTableHeaderCell>
                                            <CTableHeaderCell>Display Name</CTableHeaderCell>
                                            <CTableHeaderCell width="180">Created</CTableHeaderCell>
                                            <CTableHeaderCell width="100">Status</CTableHeaderCell>
                                        </CTableRow>
                                    </CTableHead>
                                    <CTableBody>
                                        {modules.map((item, index) => (
                                            <CTableRow key={item.id || index}>
                                                <CTableDataCell>
                                                    <strong>{item.id || index + 1}</strong>
                                                </CTableDataCell>
                                                <CTableDataCell>
                                                    <code className="bg-light px-3 py-1 rounded">
                                                        {item.module_key}
                                                    </code>
                                                </CTableDataCell>
                                                <CTableDataCell className="fw-medium">{item.name}</CTableDataCell>
                                                <CTableDataCell className="text-muted small">
                                                    {new Date(item.created_at).toLocaleDateString()} <br />
                                                    {new Date(item.created_at).toLocaleTimeString([], {
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                    })}
                                                </CTableDataCell>
                                                <CTableDataCell>
                                                    <CBadge color="success" shape="rounded-pill">
                                                        Active
                                                    </CBadge>
                                                </CTableDataCell>
                                            </CTableRow>
                                        ))}
                                    </CTableBody>
                                </CTable>
                            )}
                        </CCardBody>
                    </CCard>
                </CCol>
            </CRow>

            {/* Clean & Reusable Modal */}
            <AddPageModuleModal
                visible={visible}
                setVisible={setVisible}
                formData={formData}
                setFormData={setFormData}
                submitting={submitting}
                onSubmit={handleSubmit}
            />
        </>
    );
});

export default LanguagesPages;