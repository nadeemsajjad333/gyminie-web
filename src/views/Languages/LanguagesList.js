// src/views/languages/LanguagesList.js
import { cilLanguage, cilPencil, cilPlus } from "@coreui/icons";
import CIcon from "@coreui/icons-react";
import {
  CBadge,
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CFormInput,
  CFormSelect,
  CRow,
  CSpinner,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from "@coreui/react";
import { useEffect, useState } from "react";
import { getAllTranslationsApi, getPagesListApi, updateTranslationApi } from "../../api/translationsapi";
import { useToast } from "../../utils/ToastContext";
import LanguagesModal from "./LanguagesModal";

const LanguagesList = () => {
  const { showToast } = useToast();

  const [selectedModule, setSelectedModule] = useState(null); // Full module object
  const [modalVisible, setModalVisible] = useState(false);
  const [pages, setPages] = useState([]); // List of modules
  const [allTranslations, setAllTranslations] = useState([]); // Raw API data
  const [loading, setLoading] = useState(true);

  const [editItem, setEditItem] = useState(null);
  const [editValues, setEditValues] = useState({ en: "", ar: "" });

  // Fetch all translations from API
  const fetchTranslations = async () => {
    setLoading(true);
    try {
      const res = await getAllTranslationsApi();
      const data = res.data || res || [];
      setAllTranslations(data);
      showToast("Translations loaded successfully", "success");
    } catch (err) {
      console.error(err);
      showToast("Failed to load translations", "error");
    } finally {
      setLoading(false);
    }
  };

  // Fetch modules (pages)
  useEffect(() => {
    const fetchPages = async () => {
      try {
        const res = await getPagesListApi();
        const data = res.data || res || [];
        setPages(data);
      } catch (err) {
        showToast("Failed to load modules", "error");
      }
    };
    fetchPages();
  }, [showToast]);

  // Fetch translations on mount
  useEffect(() => {
    fetchTranslations();
  }, []);

  // Handle module selection
  const handleModuleChange = (e) => {
    const moduleKey = e.target.value;
    if (!moduleKey) {
      setSelectedModule(null);
      return;
    }
    const module = pages.find(p => p.module_key === moduleKey);
    setSelectedModule(module || null);
  };

  // Transform API data into display format
  const getDisplayTranslations = () => {
    return allTranslations.map(item => ({
      id: item.id,
      fullKey: `${item.module.module_key}.${item.translation_key}`, // e.g., booking.success
      key: item.translation_key, // just the last part
      moduleKey: item.module.module_key,
      en: item.translation_en_value || "(empty)",
      ar: item.translation_ar_value || "(empty)",
      moduleName: item.module.name,
    }));
  };

  // Filter translations based on selected module
  const filteredTranslations = selectedModule
    ? getDisplayTranslations().filter(t => t.moduleKey === selectedModule.module_key)
    : getDisplayTranslations(); // Show all if no module selected

  const handleSaveTranslation = (newData) => {
    // This would call an API to save - for now just refetch
    fetchTranslations();
    setModalVisible(false);
    showToast("Translation will be added via modal save", "info");
  };

  const handleUpdate = async (id) => {
    const translation = allTranslations.find(t => t.id === id);
    if (!translation) return;

    try {
      await updateTranslationApi(id, {
        module_id: translation.module_id,
        translation_key: translation.translation_key,
        translation_en_value: editValues.en.trim(),
        translation_ar_value: editValues.ar.trim(),
      });

      showToast("Translation updated successfully!", "success");
      setEditItem(null);
      fetchTranslations(); // Refresh list
    } catch (err) {
      const msg = err?.message || "Failed to update translation";
      showToast(msg, "error");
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
                  <strong>Translations</strong>
                </h3>
                <small className="text-muted">Manage language strings per module</small>
              </div>

              <CButton
                color="primary"
                size="lg"
                className="shadow-sm px-4"
                style={{ borderRadius: "50px" }}
                onClick={() => setModalVisible(true)}
                disabled={!selectedModule}
              >
                <CIcon icon={cilPlus} className="me-2" />
                Add Translation
              </CButton>
            </CCardHeader>

            <CCardBody>
              {/* Module Selector */}
              <CRow className="mb-4 align-items-center">
                <CCol md={6}>
                  {loading ? (
                    <CSpinner color="primary" />
                  ) : (
                    <CFormSelect
                      value={selectedModule?.module_key || ""}
                      onChange={handleModuleChange}
                    >
                      <option value="">All Modules</option>
                      {pages.map((page) => (
                        <option key={page.id} value={page.module_key}>
                          {page.name} ({page.module_key})
                        </option>
                      ))}
                    </CFormSelect>
                  )}
                </CCol>

                {selectedModule && (
                  <CCol md={6} className="text-md-end">
                    <CBadge color="info" className="py-2 px-3">
                      {selectedModule.name} • {filteredTranslations.length} keys
                    </CBadge>
                  </CCol>
                )}
                {!selectedModule && allTranslations.length > 0 && (
                  <CCol md={6} className="text-md-end">
                    <CBadge color="secondary" className="py-2 px-3">
                      Showing all • {filteredTranslations.length} total keys
                    </CBadge>
                  </CCol>
                )}
              </CRow>

              {/* Loading State */}
              {loading ? (
                <div className="text-center py-5">
                  <CSpinner color="primary" />
                  <p className="mt-3 text-muted">Loading translations...</p>
                </div>
              ) : filteredTranslations.length === 0 ? (
                <div className="text-center py-5 text-muted">
                  <CIcon icon={cilLanguage} size="xxl" className="mb-3 opacity-50" />
                  <h5>No translations found</h5>
                  {selectedModule ? (
                    <p>Click "Add Translation" to create the first key for <strong>{selectedModule.name}</strong></p>
                  ) : (
                    <p>No translations available yet.</p>
                  )}
                </div>
              ) : (
                <CTable hover responsive bordered>
                  <CTableHead color="light">
                    <CTableRow>
                      <CTableHeaderCell width="30%">Module</CTableHeaderCell>
                      <CTableHeaderCell width="25%">Key</CTableHeaderCell>
                      <CTableHeaderCell width="20%">English (EN)</CTableHeaderCell>
                      <CTableHeaderCell width="20%">Arabic (AR)</CTableHeaderCell>
                      <CTableHeaderCell width="5%">Actions</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {filteredTranslations.map((t) => (
                      <CTableRow key={t.id}>
                        <CTableDataCell className="text-muted small">
                          {t.moduleName}
                        </CTableDataCell>
                        <CTableDataCell>
                          <code className="small bg-light px-2 py-1 rounded">
                            {selectedModule ? t.key : t.fullKey}
                          </code>
                        </CTableDataCell>

                        {editItem === t.id ? (
                          <>
                            <CTableDataCell>
                              <CFormInput
                                size="sm"
                                defaultValue={t.en}
                                onChange={(e) => setEditValues({ ...editValues, en: e.target.value })}
                              />
                            </CTableDataCell>
                            <CTableDataCell>
                              <CFormInput
                                size="sm"
                                defaultValue={t.ar}
                                dir="rtl"
                                className="text-end"
                                onChange={(e) => setEditValues({ ...editValues, ar: e.target.value })}
                              />
                            </CTableDataCell>
                            <CTableDataCell>
                              <div className="d-flex gap-1">
                                <CButton size="sm" color="success" onClick={() => handleUpdate(t.id)}>
                                  Save
                                </CButton>
                                <CButton size="sm" color="secondary" onClick={() => setEditItem(null)}>
                                  Cancel
                                </CButton>
                              </div>
                            </CTableDataCell>
                          </>
                        ) : (
                          <>
                            <CTableDataCell className="fw-medium">
                              {t.en}
                            </CTableDataCell>
                            <CTableDataCell dir="rtl" className="fw-medium text-end">
                              {t.ar}
                            </CTableDataCell>
                            <CTableDataCell>
                              <CButton
                                size="sm"
                                color="warning"
                                onClick={() => {
                                  const item = filteredTranslations.find(t => t.id === t.id);
                                  setEditItem(t.id);
                                  setEditValues({ en: t.en, ar: t.ar });
                                }}
                              >
                                <CIcon icon={cilPencil} />
                              </CButton>
                            </CTableDataCell>
                          </>
                        )}
                      </CTableRow>
                    ))}
                  </CTableBody>
                </CTable>
              )}
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      <LanguagesModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSaveTranslation}
        selectedModule={selectedModule}
        onSuccess={handleSaveTranslation}
      />
    </>
  );
};

export default LanguagesList;