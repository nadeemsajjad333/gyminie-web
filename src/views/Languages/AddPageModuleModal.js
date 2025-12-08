// components/AddPageModuleModal.jsx
import { cilPlus } from "@coreui/icons";
import CIcon from "@coreui/icons-react";
import {
    CButton,
    CCol,
    CForm,
    CFormFloating,
    CFormInput,
    CFormLabel,
    CModal,
    CModalBody,
    CModalFooter,
    CModalHeader,
    CModalTitle,
    CRow,
    CSpinner,
} from "@coreui/react";

const AddPageModuleModal = ({
  visible,
  setVisible,
  formData,
  setFormData,
  submitting,
  onSubmit,
}) => {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <CModal visible={visible} onClose={() => setVisible(false)} backdrop="static" size="lg">
      <CModalHeader className="border-0">
        <CModalTitle className="d-flex align-items-center gap-2">
          <CIcon icon={cilPlus} className="text-primary" />
          Add New Translation Module
        </CModalTitle>
      </CModalHeader>
      <CModalBody>
        <CForm>
          <CRow className="g-4">
            <CCol md={6}>
              <CFormFloating>
                <CFormInput
                  type="text"
                  id="module_key"
                  name="module_key"
                  placeholder="booking"
                  value={formData.module_key}
                  onChange={handleInputChange}
                  disabled={submitting}
                />
                <CFormLabel htmlFor="module_key">Module Key *</CFormLabel>
                <small className="text-muted">
                  Unique identifier (lowercase, no spaces)
                </small>
              </CFormFloating>
            </CCol>
            <CCol md={6}>
              <CFormFloating>
                <CFormInput
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Booking Module"
                  value={formData.name}
                  onChange={handleInputChange}
                  disabled={submitting}
                />
                <CFormLabel htmlFor="name">Display Name *</CFormLabel>
                <small className="text-muted">Human-readable name</small>
              </CFormFloating>
            </CCol>
          </CRow>

          <div className="mt-4 p-3 bg-light rounded border-start border-primary border-4">
            <small>
              <strong>Example:</strong><br />
              <code>module_key:</code> <code>dashboard</code> → <code>name:</code> Dashboard Module
            </small>
          </div>
        </CForm>
      </CModalBody>
      <CModalFooter className="border-0">
        <CButton color="light" onClick={() => setVisible(false)} disabled={submitting}>
          Cancel
        </CButton>
        <CButton
          color="primary"
          onClick={onSubmit}
          disabled={!formData.module_key.trim() || !formData.name.trim() || submitting}
          className="px-4"
        >
          {submitting ? (
            <>
              <CSpinner size="sm" className="me-2" />
              Adding...
            </>
          ) : (
            "Add Module"
          )}
        </CButton>
      </CModalFooter>
    </CModal>
  );
};

export default AddPageModuleModal;