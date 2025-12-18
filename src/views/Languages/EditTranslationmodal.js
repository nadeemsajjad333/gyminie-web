// src/views/languages/EditTranslationModal.js
import {
    CButton,
    CCol,
    CFormTextarea,
    CModal,
    CModalBody,
    CModalFooter,
    CModalHeader,
    CModalTitle,
    CRow,
} from '@coreui/react';

const EditTranslationModal = ({
  visible,
  onClose,
  onSave,
  editingTranslation,
  editValues,
  onEditValuesChange,
  selectedModule
}) => {
  if (!editingTranslation) return null;

  return (
    <CModal 
      visible={visible} 
      onClose={onClose} 
      size="lg"
      backdrop="static"
    >
      <CModalHeader onClose={onClose}>
        <CModalTitle>Edit Translation</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <CRow>
          <CCol xs={12} className="mb-3">
            <div className="small text-muted mb-1">Module</div>
            <div className="fw-medium bg-light p-2 rounded">
              {editingTranslation.moduleName}
            </div>
          </CCol>
          
          <CCol xs={12} className="mb-3">
            <div className="small text-muted mb-1">Translation Key</div>
            <code className="bg-light p-2 rounded d-block">
              {selectedModule ? editingTranslation.key : editingTranslation.fullKey}
            </code>
          </CCol>
          
          <CCol xs={12} className="mb-4">
            <div className="small text-muted mb-1">English (EN) Translation</div>
            <CFormTextarea
              value={editValues.en}
              onChange={(e) => onEditValuesChange({ ...editValues, en: e.target.value })}
              rows={5}
              placeholder="Enter English translation"
              className="mb-2"
            />
            <div className="d-flex justify-content-between">
              <small className="text-muted">
                Characters: {editValues.en.length}
              </small>
              <small className="text-muted">
                Lines: {editValues.en.split('\n').length}
              </small>
            </div>
          </CCol>
          
          <CCol xs={12} className="mb-4">
            <div className="small text-muted mb-1">Arabic (AR) Translation</div>
            <CFormTextarea
              value={editValues.ar}
              onChange={(e) => onEditValuesChange({ ...editValues, ar: e.target.value })}
              rows={5}
              placeholder="Enter Arabic translation"
              dir="rtl"
              className="text-end mb-2"
            />
            <div className="d-flex justify-content-between">
              <small className="text-muted">
                Lines: {editValues.ar.split('\n').length}
              </small>
              <small className="text-muted">
                Characters: {editValues.ar.length}
              </small>
            </div>
          </CCol>
        </CRow>
      </CModalBody>
      <CModalFooter>
        <CButton 
          color="secondary" 
          variant="outline" 
          onClick={onClose}
        >
          Cancel
        </CButton>
        <CButton 
          color="primary" 
          onClick={onSave}
          disabled={!editValues.en.trim() && !editValues.ar.trim()}
        >
          Save Changes
        </CButton>
      </CModalFooter>
    </CModal>
  );
};

export default EditTranslationModal;