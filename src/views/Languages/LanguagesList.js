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
  CFormSelect,
  CPagination,
  CPaginationItem,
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
import EditTranslationModal from "./EditTranslationmodal";
import LanguagesModal from "./LanguagesModal";
const LanguagesList = () => {
  const { showToast } = useToast();
  const [selectedModule, setSelectedModule] = useState(null);
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [pages, setPages] = useState([]);
  const [allTranslations, setAllTranslations] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Edit modal state
  const [editingTranslation, setEditingTranslation] = useState(null);
  const [editValues, setEditValues] = useState({ en: "", ar: "" });
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 50;

  const fetchTranslations = async () => {
    setLoading(true);
    try {
      const res = await getAllTranslationsApi();
      const data = res.data || res || [];
      setAllTranslations(data);
      // showToast("Translations loaded successfully", "success");
    } catch (err) {
      console.error(err);
      showToast("Failed to load translations", "danger");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchPages = async () => {
      try {
        const res = await getPagesListApi();
        const data = res.data || res || [];
        setPages(data);
      } catch (err) {
        showToast("Failed to load modules", "danger");
      }
    };
    fetchPages();
  }, [showToast]);

  useEffect(() => {
    fetchTranslations();
  }, []);

  const handleModuleChange = (e) => {
    const moduleKey = e.target.value;
    if (!moduleKey) {
      setSelectedModule(null);
      setCurrentPage(1);
      return;
    }
    const module = pages.find((p) => p.module_key === moduleKey);
    setSelectedModule(module || null);
    setCurrentPage(1);
  };

  const getDisplayTranslations = () => {
    return allTranslations.map((item) => ({
      id: item.id,
      fullKey: `${item.module.module_key}.${item.translation_key}`,
      key: item.translation_key,
      moduleKey: item.module.module_key,
      en: item.translation_en_value || "(empty)",
      ar: item.translation_ar_value || "(empty)",
      moduleName: item.module.name,
      module_id: item.module_id,
    }));
  };

  const filteredTranslations = selectedModule
    ? getDisplayTranslations().filter((t) => t.moduleKey === selectedModule.module_key)
    : getDisplayTranslations();

  // Pagination calculations
  const totalPages = Math.ceil(filteredTranslations.length / ITEMS_PER_PAGE);
  const paginatedTranslations = filteredTranslations.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleOpenEditModal = (translation) => {
    setEditingTranslation(translation);
    setEditValues({
      en: translation.en === "(empty)" ? "" : translation.en,
      ar: translation.ar === "(empty)" ? "" : translation.ar,
    });
    setEditModalVisible(true);
  };

  const handleUpdate = async () => {
    if (!editingTranslation) return;

    const translation = allTranslations.find((t) => t.id === editingTranslation.id);
    if (!translation) return;

    try {
      await updateTranslationApi(editingTranslation.id, {
        module_id: translation.module_id,
        translation_key: translation.translation_key,
        translation_en_value: editValues.en.trim(),
        translation_ar_value: editValues.ar.trim(),
      });
      showToast("Translation updated successfully!", "success");
      setEditModalVisible(false);
      setEditingTranslation(null);
      setEditValues({ en: "", ar: "" });
      fetchTranslations();
    } catch (err) {
      const msg = err?.message || "Failed to update translation";
      showToast(msg, "danger");
    }
  };

  const handleSaveTranslation = (newData) => {
    fetchTranslations();
    setAddModalVisible(false);
    showToast("Translation added successfully", "success");
  };

  const handleEditValuesChange = (newValues) => {
    setEditValues(newValues);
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
              <CCol className="d-flex justify-content-end">
                <CButton
                  disabled={!selectedModule}
                  color="primary"
                  variant="outline"
                  onClick={() => setAddModalVisible(true)}
                >
                  <CIcon icon={cilPlus} className="me-2" />
                  Add Translation
                </CButton>
              </CCol>
            </CCardHeader>
            <CCardBody>
              {/* Module Selector */}
              <CRow className="mb-4 align-items-center">
                <CCol md={6}>
                  {loading ? (
                    <CSpinner color="primary" />
                  ) : (
                    <CFormSelect value={selectedModule?.module_key || ""} onChange={handleModuleChange}>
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
                    <p>
                      Click "Add Translation" to create the first key for <strong>{selectedModule.name}</strong>
                    </p>
                  ) : (
                    <p>No translations available yet.</p>
                  )}
                </div>
              ) : (
                <>
                  <CTable hover responsive bordered>
                    <CTableHead color="light">
                      <CTableRow>
                        <CTableHeaderCell width="20%">Module</CTableHeaderCell>
                        <CTableHeaderCell width="20%">Key</CTableHeaderCell>
                        <CTableHeaderCell width="25%">English (EN)</CTableHeaderCell>
                        <CTableHeaderCell width="25%">Arabic (AR)</CTableHeaderCell>
                        <CTableHeaderCell width="10%">Actions</CTableHeaderCell>
                      </CTableRow>
                    </CTableHead>
                    <CTableBody>
                      {paginatedTranslations.map((t) => (
                        <CTableRow key={t.id}>
                          <CTableDataCell className="text-muted small">
                            {t.moduleName}
                          </CTableDataCell>
                          <CTableDataCell>
                            <code 
                              className="small bg-light px-2 py-1 rounded d-block text-truncate" 
                              style={{ maxWidth: "200px" }}
                              title={selectedModule ? t.key : t.fullKey}
                            >
                              {selectedModule ? t.key : t.fullKey}
                            </code>
                          </CTableDataCell>
                          <CTableDataCell>
                            <div 
                              className="text-truncate" 
                              style={{ maxWidth: "250px" }} 
                              title={t.en}
                            >
                              {t.en}
                            </div>
                          </CTableDataCell>
                          <CTableDataCell dir="rtl" className="text-end">
                            <div 
                              className="text-truncate text-start" 
                              dir="rtl" 
                              style={{ maxWidth: "250px" }} 
                              title={t.ar}
                            >
                              {t.ar}
                            </div>
                          </CTableDataCell>
                          <CTableDataCell>
                            <CButton
                              size="sm"
                              color="warning"
                              variant="outline"
                              onClick={() => handleOpenEditModal(t)}
                              title="Edit translation"
                            >
                              <CIcon icon={cilPencil} />
                            </CButton>
                          </CTableDataCell>
                        </CTableRow>
                      ))}
                    </CTableBody>
                  </CTable>
                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="d-flex justify-content-end mt-3">
                      <CPagination aria-label="Page navigation example">
                        <CPaginationItem
                          disabled={currentPage === 1}
                          onClick={() => setCurrentPage(1)}
                        >
                          First
                        </CPaginationItem>
                        <CPaginationItem
                          disabled={currentPage === 1}
                          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        >
                          Prev
                        </CPaginationItem>
                        {[...Array(totalPages)].map((_, idx) => {
                          const pageNum = idx + 1;
                          if (pageNum < currentPage - 2 || pageNum > currentPage + 2) return null;
                          return (
                            <CPaginationItem
                              key={pageNum}
                              active={currentPage === pageNum}
                              onClick={() => setCurrentPage(pageNum)}
                            >
                              {pageNum}
                            </CPaginationItem>
                          );
                        })}
                        <CPaginationItem
                          disabled={currentPage === totalPages}
                          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                        >
                          Next
                        </CPaginationItem>
                        <CPaginationItem
                          disabled={currentPage === totalPages}
                          onClick={() => setCurrentPage(totalPages)}
                        >
                          Last
                        </CPaginationItem>
                      </CPagination>
                    </div>
                  )}
                </>
              )}
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* Edit Translation Modal */}
      <EditTranslationModal
        visible={editModalVisible}
        onClose={() => {
          setEditModalVisible(false);
          setEditingTranslation(null);
          setEditValues({ en: "", ar: "" });
        }}
        onSave={handleUpdate}
        editingTranslation={editingTranslation}
        editValues={editValues}
        onEditValuesChange={handleEditValuesChange}
        selectedModule={selectedModule}
      />

      {/* Add Translation Modal */}
      <LanguagesModal
        visible={addModalVisible}
        onClose={() => setAddModalVisible(false)}
        onSave={handleSaveTranslation}
        selectedModule={selectedModule}
        onSuccess={handleSaveTranslation}
      />
    </>
  );
};

export default LanguagesList;