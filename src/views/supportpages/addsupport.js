// src/views/support/AddSupport.jsx
import { cilPlus, cilTrash } from "@coreui/icons";
import CIcon from "@coreui/icons-react";
import {
  CButton,
  CCard,
  CCardBody,
  CContainer,
  CForm,
  CFormInput,
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CSpinner,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from "@coreui/react";
import { useCallback, useEffect, useState } from "react";
import { FaEdit } from "react-icons/fa";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

import {
  addSupportFAQApi,
  deleteSupportFAQApi,
  getSupportFAQListApi,
  updateSupportFAQApi,
} from "../../api/supportpagesapi";
import { useToast } from "../../utils/ToastContext";

const AddSupport = () => {
  const { showToast } = useToast();

  const [faqs, setFaqs] = useState([]);
  const [fetching, setFetching] = useState(true);

  // Modals
  const [addModal, setAddModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [faqToDelete, setFaqToDelete] = useState(null);
  const [editingFaq, setEditingFaq] = useState(null);

  // Form states
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  // Quill config
  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      [{ size: ["small", false, "large", "huge"] }],
      ["bold", "italic", "underline", "strike"],
      [{ color: [] }, { background: [] }],
      [{ script: "sub" }, { script: "super" }],
      [{ list: "ordered" }, { list: "bullet" }],
      [{ indent: "-1" }, { indent: "+1" }],
      [{ align: [] }],
      ["clean"],
    ],
  };

  const formats = [
    "header", "size", "bold", "italic", "underline", "strike",
    "color", "background", "script", "list", "bullet", "indent", "align"
  ];

  // Fetch FAQs
  const fetchFAQs = useCallback(async () => {
    setFetching(true);
    try {
      const response = await getSupportFAQListApi();
      console.log("API Response:", response);

      const faqList = response?.data || response || [];
      const sorted = faqList.sort((a, b) => (a.id || 0) - (b.id || 0));
      setFaqs(sorted);
    } catch (err) {
      console.error("Error fetching FAQs:", err);
      showToast("Failed to load FAQs", "danger");
      setFaqs([]);
    } finally {
      setFetching(false);
    }
  }, []);

  useEffect(() => {
    fetchFAQs();
  }, [fetchFAQs]);

  const openAddModal = () => {
    setQuestion("");
    setAnswer("");
    setAddModal(true);
  };

  const openEditModal = (faq) => {
    setEditingFaq(faq);
    setQuestion(faq.question);
    setAnswer(faq.answer);
    setEditModal(true);
  };

  const confirmDelete = (faq) => {
    setFaqToDelete(faq);
    setDeleteModal(true);
  };

  // Add FAQ
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!question.trim() || !answer.trim()) {
      showToast("Please fill in both question and answer", "danger");
      return;
    }

    setLoading(true);
    try {
      await addSupportFAQApi({ question: question.trim(), answer });
      showToast("FAQ added successfully!", "success");
      setAddModal(false);
      fetchFAQs();
    } catch (err) {
      showToast(err.message || "Failed to add FAQ", "danger");
    } finally {
      setLoading(false);
    }
  };

  // Update FAQ
  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!question.trim() || !answer.trim()) {
      showToast("Please fill in both question and answer", "danger");
      return;
    }

    setLoading(true);
    try {
      await updateSupportFAQApi(editingFaq.id, {
        question: question.trim(),
        answer,
      });
      showToast("FAQ updated successfully!", "success");
      setEditModal(false);
      fetchFAQs();
    } catch (err) {
      showToast(err.message || "Failed to update FAQ", "danger");
    } finally {
      setLoading(false);
    }
  };

  // Delete FAQ
  const handleDelete = async () => {
    if (!faqToDelete) return;

    try {
      await deleteSupportFAQApi(faqToDelete.id);
      showToast("FAQ deleted successfully!", "success");
      setDeleteModal(false);
      setFaqToDelete(null);
      fetchFAQs();
    } catch (err) {
      showToast(err.message || "Failed to delete FAQ", "danger");
    }
  };

  const closeAddModal = () => {
    setAddModal(false);
    setQuestion("");
    setAnswer("");
  };

  const closeEditModal = () => {
    setEditModal(false);
    setEditingFaq(null);
    setQuestion("");
    setAnswer("");
  };

  return (
    <CContainer className="mt-4">
      <CCard className="mb-4 shadow-sm">
        <CCardBody>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4>Support FAQ Management</h4>
            <CButton color="primary" onClick={openAddModal}>
              <CIcon icon={cilPlus} className="me-2" />
              Add FAQ
            </CButton>
          </div>
        </CCardBody>
      </CCard>

      <CCard className="shadow-sm">
        <CCardBody>
          {fetching ? (
            <div className="text-center py-5">
              <CSpinner color="primary" />
              <p className="mt-3 text-muted">Loading FAQs...</p>
            </div>
          ) : (
            <CTable hover responsive>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>#</CTableHeaderCell>
                  <CTableHeaderCell>Question</CTableHeaderCell>
                  <CTableHeaderCell>Answer Preview</CTableHeaderCell>
                  <CTableHeaderCell>Actions</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {faqs.length === 0 ? (
                  <CTableRow>
                    <CTableDataCell colSpan={4} className="text-center text-muted py-5">
                      No FAQs found. Click "Add FAQ" to create one!
                    </CTableDataCell>
                  </CTableRow>
                ) : (
                  faqs.map((faq, index) => (
                    <CTableRow key={faq.id}>
                      <CTableDataCell>{index + 1}</CTableDataCell>
                      <CTableDataCell><strong>{faq.question}</strong></CTableDataCell>
                      <CTableDataCell>
                        <div
                          dangerouslySetInnerHTML={{ __html: faq.answer }}
                          style={{
                            maxHeight: "100px",
                            overflow: "hidden",
                            display: "-webkit-box",
                            WebkitLineClamp: 4,
                            WebkitBoxOrient: "vertical",
                          }}
                        />
                      </CTableDataCell>
                      <CTableDataCell>
                        <CButton
                          size="sm"
                          color="warning"
                          className="me-2"
                          onClick={() => openEditModal(faq)}
                        >
                          <FaEdit />
                        </CButton>
                        <CButton
                          size="sm"
                          color="danger"
                          onClick={() => confirmDelete(faq)}
                        >
                          <CIcon icon={cilTrash} />
                        </CButton>
                      </CTableDataCell>
                    </CTableRow>
                  ))
                )}
              </CTableBody>
            </CTable>
          )}
        </CCardBody>
      </CCard>

      {/* Add Modal */}
      <CModal visible={addModal} onClose={closeAddModal} size="lg">
        <CModalHeader closeButton><CModalTitle>Add New FAQ</CModalTitle></CModalHeader>
        <CModalBody>
          <CForm onSubmit={handleAdd}>
            <div className="mb-3">
              <label className="form-label fw-bold">Question</label>
              <CFormInput
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="e.g., How do I reset my password?"
                required
              />
            </div>
            <div className="mb-4">
              <label className="form-label fw-bold">Answer</label>
              <ReactQuill
                theme="snow"
                value={answer}
                onChange={setAnswer}
                modules={modules}
                formats={formats}
                style={{ height: "300px" }}
              />
            </div>
            <div className="d-flex justify-content-end gap-2 mt-5">
              <CButton color="secondary" onClick={closeAddModal}>Cancel</CButton>
              <CButton color="primary" type="submit" disabled={loading}>
                {loading ? <>Saving... <CSpinner size="sm" /></> : "Add FAQ"}
              </CButton>
            </div>
          </CForm>
        </CModalBody>
      </CModal>

      {/* Edit Modal */}
      <CModal visible={editModal} onClose={closeEditModal} size="lg">
        <CModalHeader closeButton><CModalTitle>Edit FAQ</CModalTitle></CModalHeader>
        <CModalBody>
          <CForm onSubmit={handleUpdate}>
            <div className="mb-3">
              <label className="form-label fw-bold">Question</label>
              <CFormInput
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                required
              />
            </div>
            <div className="mb-4">
              <label className="form-label fw-bold">Answer</label>
              <ReactQuill
                theme="snow"
                value={answer}
                onChange={setAnswer}
                modules={modules}
                formats={formats}
                style={{ height: "300px" }}
              />
            </div>
            <div className="d-flex justify-content-end gap-2 mt-5">
              <CButton color="secondary" onClick={closeEditModal}>Cancel</CButton>
              <CButton color="primary" type="submit" disabled={loading}>
                {loading ? <>Updating... <CSpinner size="sm" /></> : "Update FAQ"}
              </CButton>
            </div>
          </CForm>
        </CModalBody>
      </CModal>

      {/* Delete Confirmation Modal */}
      <CModal visible={deleteModal} onClose={() => setDeleteModal(false)}>
        <CModalHeader closeButton><CModalTitle>Delete FAQ?</CModalTitle></CModalHeader>
        <CModalBody>
          {faqToDelete && (
            <>
              <p>Are you sure you want to delete this FAQ?</p>
              <strong>{faqToDelete.question}</strong>
            </>
          )}
        </CModalBody>
        <div className="d-flex justify-content-end gap-2 p-3">
          <CButton color="secondary" onClick={() => setDeleteModal(false)}>Cancel</CButton>
          <CButton color="danger" onClick={handleDelete}>Delete</CButton>
        </div>
      </CModal>
    </CContainer>
  );
};

export default AddSupport;