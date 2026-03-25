// src/pages/trainers/TrainerList.jsx  (or wherever your path is)
import { cilUserFollow } from "@coreui/icons";
import CIcon from "@coreui/icons-react";
import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CFormInput,
  CFormSelect,
  CFormTextarea,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CPagination,
  CPaginationItem,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from "@coreui/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import ConfirmationModal from "../../components/ConfirmationModal";
import Loading from "../../components/Loading";
import "../../scss/style.scss";
import { deleteTrainer, fetchTrainers, updateTrainer } from "../../slice/trainerSlice";
import { useToast } from "../../utils/ToastContext";
import AddTrainer from "./AddTrainerModal";

// ─── DEBOUNCE HOOK ───────────────────────────────────────────────
function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}
// ───────────────────────────────────────────────────────────────────

const TrainerList = () => {
  const { showToast } = useToast();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const specializations = [
    "All",
    "Strength Training",
    "Cardio Fitness",
    "Yoga",
    "CrossFit",
    "Weightlifting",
    "Pilates",
    "Zumba",
  ];

  const { items: trainers, loading } = useSelector((state) => state.trainers);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 25;

  // Live filters (what user is typing)
  const [filters, setFilters] = useState({
    name: "",
    email: "",
    phone_number: "",
    specialization: "All",
    experience_years: "",
    bio: "",
  });

  // Debounced version used for actual filtering
  const debouncedFilters = useDebounce(filters, 400);

  // Applied filters (what is currently filtering the list)
  const [appliedFilters, setAppliedFilters] = useState(filters);

  useEffect(() => {
    setAppliedFilters(debouncedFilters);
    setCurrentPage(1); // reset to first page on filter change
  }, [debouncedFilters]);

  // Sorting
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [expandedBioId, setExpandedBioId] = useState(null);

  // Modal states
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [updateForm, setUpdateForm] = useState({});
  const [isUpdateDisabled, setIsUpdateDisabled] = useState(true);

  // Fetch trainers
  const getTrainers = useCallback(() => {
    dispatch(fetchTrainers());
  }, [dispatch]);

  useEffect(() => {
    getTrainers();
  }, [getTrainers]);

  useEffect(() => {
    const totalPages = Math.ceil(trainers.length / itemsPerPage);
    if (currentPage > totalPages) {
      setCurrentPage(totalPages || 1);
    }
  }, [trainers, itemsPerPage, currentPage]);

  // Helper for getting values (used in sorting & filtering)
  const getValue = (trainer, key) => {
    switch (key) {
      case "name":
        return trainer.user?.name?.toLowerCase() || "";
      case "email":
        return trainer.user?.email?.toLowerCase() || "";
      case "phone_number":
        return trainer.user?.phone_number?.toLowerCase() || "";
      case "specialization":
        return trainer.specialization?.toLowerCase() || "";
      case "experience_years":
        return Number(trainer.experience_years) || 0;
      case "bio":
        return trainer.bio?.toLowerCase() || "";
      default:
        return "";
    }
  };

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        if (prev.direction === "asc") return { key, direction: "desc" };
        if (prev.direction === "desc") return { key: null, direction: null };
        return { key, direction: "asc" };
      }
      return { key, direction: "asc" };
    });
  };

  const getSortArrow = (key) => {
    if (sortConfig.key !== key) return "↕";
    return sortConfig.direction === "asc" ? "↑" : sortConfig.direction === "desc" ? "↓" : "↕";
  };

  // Filtering + Sorting (memoized)
  const filteredData = useMemo(() => {
    let data = trainers.filter((trainer) => {
      const { name, email, phone_number, specialization, experience_years, bio } = appliedFilters;

      return (
        (!name || trainer.user?.name?.toLowerCase().includes(name.trim().toLowerCase())) &&
        (!email || trainer.user?.email?.toLowerCase().includes(email.trim().toLowerCase())) &&
        (!phone_number ||
          trainer.user?.phone_number?.toLowerCase().includes(phone_number.trim().toLowerCase())) &&
        (specialization === "All" || trainer.specialization === specialization) &&
        (!experience_years || String(trainer.experience_years) === experience_years.trim()) &&
        (!bio || trainer.bio?.toLowerCase().includes(bio.trim().toLowerCase()))
      );
    });

    if (sortConfig.key && sortConfig.direction) {
      data.sort((a, b) => {
        const valA = getValue(a, sortConfig.key);
        const valB = getValue(b, sortConfig.key);

        if (typeof valA === "number" && typeof valB === "number") {
          return sortConfig.direction === "asc" ? valA - valB : valB - valA;
        }

        if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
        if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return data;
  }, [trainers, appliedFilters, sortConfig]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset handler
  const handleReset = () => {
    const resetFilters = {
      name: "",
      email: "",
      phone_number: "",
      specialization: "All",
      experience_years: "",
      bio: "",
    };
    setFilters(resetFilters);
    // debounced filters will follow → list will reset
  };

  const handleOpenUpdateModal = (trainer) => {
    setSelectedTrainer(trainer);
    setUpdateForm({
      id: trainer.id,
      bio: trainer.bio || "",
      specialization: trainer.specialization || "",
      experience_years: trainer.experience_years || "",
      name: trainer.user?.name || "",
      email: trainer.user?.email || "",
      phone_number: trainer.user?.phone_number || "",
      user_id: trainer.user_id,
    });
    setIsUpdateDisabled(true);
    setUpdateModalVisible(true);
  };

  const handleUpdateChange = (field, value) => {
    setUpdateForm((prev) => {
      const newForm = { ...prev, [field]: value };

      // Very basic deep compare — you can improve it if needed
      const isSame =
        newForm.name === selectedTrainer?.user?.name &&
        newForm.email === selectedTrainer?.user?.email &&
        newForm.phone_number === selectedTrainer?.user?.phone_number &&
        newForm.specialization === selectedTrainer?.specialization &&
        String(newForm.experience_years) === String(selectedTrainer?.experience_years) &&
        newForm.bio === selectedTrainer?.bio;

      setIsUpdateDisabled(isSame);
      return newForm;
    });
  };

  const handleUpdateSubmit = async () => {
    try {
      const resp = await dispatch(
        updateTrainer({ id: selectedTrainer.id, data: updateForm })
      ).unwrap();
      showToast(resp.message || "Trainer updated!", "success");
      setUpdateModalVisible(false);
    } catch (err) {
      console.error("Error updating trainer:", err);
      showToast(err?.message || "Failed to update trainer", "danger");
    }
  };

  const handleOpenDeleteModal = (trainer) => {
    setSelectedTrainer(trainer);
    setDeleteModalVisible(true);
  };

  const handleDelete = async () => {
    try {
      await dispatch(deleteTrainer(selectedTrainer.id)).unwrap();
      showToast("Trainer deleted!", "success");
      setDeleteModalVisible(false);
    } catch (err) {
      console.error("Error deleting trainer:", err);
      showToast(err?.message || "Failed to delete trainer", "danger");
    }
  };

  return (
    <CContainer className="mt-4">
      {/* Search Filters – LIVE */}
      <CCard className="mb-4 shadow-sm">
        <CCardBody>
          <CRow className="mb-3">
            <CCol md={4}>
              <CFormInput
                label="Name"
                placeholder="Search Name..."
                value={filters.name}
                onChange={(e) => setFilters((prev) => ({ ...prev, name: e.target.value }))}
              />
            </CCol>
            <CCol md={4}>
              <CFormInput
                label="Email"
                placeholder="Search Email..."
                value={filters.email}
                onChange={(e) => setFilters((prev) => ({ ...prev, email: e.target.value }))}
              />
            </CCol>
            <CCol md={4}>
              <CFormInput
                label="Phone"
                placeholder="Search Phone..."
                value={filters.phone_number}
                onChange={(e) => setFilters((prev) => ({ ...prev, phone_number: e.target.value }))}
              />
            </CCol>
          </CRow>

          <CRow className="mb-3">
            <CCol md={4}>
              <CFormSelect
                label="Specialization"
                value={filters.specialization}
                onChange={(e) => setFilters((prev) => ({ ...prev, specialization: e.target.value }))}
              >
                {specializations.map((spec, idx) => (
                  <option key={idx} value={spec}>
                    {spec}
                  </option>
                ))}
              </CFormSelect>
            </CCol>
            <CCol md={4}>
              <CFormInput
                label="Experience Years"
                placeholder="e.g. 5"
                type="number"
                value={filters.experience_years}
                onChange={(e) => setFilters((prev) => ({ ...prev, experience_years: e.target.value }))}
              />
            </CCol>
            <CCol md={4}>
              <CFormInput
                label="Bio"
                placeholder="Search in bio..."
                value={filters.bio}
                onChange={(e) => setFilters((prev) => ({ ...prev, bio: e.target.value }))}
              />
            </CCol>
          </CRow>

          <CRow>
            <CCol>
              <CButton color="secondary" className="me-2" onClick={handleReset}>
                Reset
              </CButton>
            </CCol>
            <CCol className="d-flex justify-content-end">
              <CButton
                color="primary"
                variant="outline"
                onClick={() => setAddModalVisible(true)}
              >
                <CIcon icon={cilUserFollow} className="me-2" />
                Add Trainer
              </CButton>
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>

      {/* Table */}
      <CCard className="shadow-sm border-0">
        <CCardBody>
          {loading ? (
            <Loading text="Fetching Trainers..." />
          ) : (
            <CTable hover responsive className="mb-4 border rounded">
              <CTableHead>
                <CTableRow className="custom-table-header">
                  {[
                    { key: "name", label: "Name" },
                    { key: "email", label: "Email" },
                    { key: "phone_number", label: "Phone" },
                    { key: "specialization", label: "Specialization" },
                    { key: "experience_years", label: "Experience" },
                    { key: "bio", label: "Bio" },
                  ].map(({ key, label }) => (
                    <CTableHeaderCell
                      key={key}
                      onClick={() => handleSort(key)}
                      style={{ cursor: "pointer" }}
                    >
                      {label} {getSortArrow(key)}
                    </CTableHeaderCell>
                  ))}
                  <CTableHeaderCell>Actions</CTableHeaderCell>
                </CTableRow>
              </CTableHead>

              <CTableBody>
                {paginatedData.length > 0 ? (
                  paginatedData.map((trainer) => (
                    <CTableRow key={trainer.id}>
                      <CTableDataCell>{trainer.user?.name}</CTableDataCell>
                      <CTableDataCell>{trainer.user?.email}</CTableDataCell>
                      <CTableDataCell>{trainer.user?.phone_number}</CTableDataCell>
                      <CTableDataCell>{trainer.specialization}</CTableDataCell>
                      <CTableDataCell>{trainer.experience_years}</CTableDataCell>
                      <CTableDataCell style={{ maxWidth: "250px" }}>
                        {trainer.bio ? (
                          <div>
                            {expandedBioId === trainer.id ? (
                              <>
                                {trainer.bio}
                                <br />
                                <a
                                  href="#"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    setExpandedBioId(null);
                                  }}
                                  style={{ fontSize: "0.9em", color: "#0d6efd" }}
                                >
                                  See less
                                </a>
                              </>
                            ) : (
                              <>
                                {trainer.bio.length > 70
                                  ? trainer.bio.substring(0, 70) + "..."
                                  : trainer.bio}
                                {trainer.bio.length > 70 && (
                                  <a
                                    href="#"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setExpandedBioId(trainer.id);
                                    }}
                                    style={{ fontSize: "0.9em", color: "#0d6efd" }}
                                  >
                                    {" "}
                                    See more
                                  </a>
                                )}
                              </>
                            )}
                          </div>
                        ) : (
                          <span className="text-muted">No bio</span>
                        )}
                      </CTableDataCell>
                      <CTableDataCell>
                        <FaEdit
                          className="action-icons edit me-3"
                          onClick={() => handleOpenUpdateModal(trainer)}
                        />
                        <FaTrash
                          className="action-icons delete"
                          onClick={() => handleOpenDeleteModal(trainer)}
                        />
                      </CTableDataCell>
                    </CTableRow>
                  ))
                ) : (
                  <CTableRow>
                    <CTableDataCell colSpan={7} className="text-center text-muted py-4">
                      No trainers found.
                    </CTableDataCell>
                  </CTableRow>
                )}
              </CTableBody>
            </CTable>
          )}

          {/* Pagination – improved version with ellipsis */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-end mt-4">
              <CPagination className="mb-0">
                <CPaginationItem
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(1)}
                >
                  « First
                </CPaginationItem>
                <CPaginationItem
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                >
                  ‹ Prev
                </CPaginationItem>

                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const page = currentPage - 2 + i;
                  if (page >= 1 && page <= totalPages) {
                    return (
                      <CPaginationItem
                        key={page}
                        active={page === currentPage}
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </CPaginationItem>
                    );
                  }
                  return null;
                })}

                <CPaginationItem
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                >
                  Next ›
                </CPaginationItem>
                <CPaginationItem
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(totalPages)}
                >
                  Last »
                </CPaginationItem>
              </CPagination>
            </div>
          )}
        </CCardBody>
      </CCard>

      {/* Add Modal */}
      <CModal visible={addModalVisible} onClose={() => setAddModalVisible(false)} size="lg">
        <CModalHeader>
          <CModalTitle>Add New Trainer</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <AddTrainer onClose={() => setAddModalVisible(false)} onSuccess={getTrainers} />
        </CModalBody>
      </CModal>

      {/* Update Modal */}
      <CModal visible={updateModalVisible} onClose={() => setUpdateModalVisible(false)} size="lg">
        <CModalHeader>
          <CModalTitle>Update Trainer</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CFormInput
            className="mb-3"
            value={updateForm.name || ""}
            onChange={(e) => handleUpdateChange("name", e.target.value)}
            label="Name"
          />
          <CFormInput
            className="mb-3"
            value={updateForm.email || ""}
            onChange={(e) => handleUpdateChange("email", e.target.value)}
            label="Email"
          />
          <CFormInput
            className="mb-3"
            value={updateForm.phone_number || ""}
            onChange={(e) => handleUpdateChange("phone_number", e.target.value)}
            label="Phone"
          />
          <CFormSelect
            className="mb-3"
            value={updateForm.specialization || ""}
            onChange={(e) => handleUpdateChange("specialization", e.target.value)}
            label="Specialization"
          >
            {specializations
              .filter((s) => s !== "All")
              .map((spec, idx) => (
                <option key={idx} value={spec}>
                  {spec}
                </option>
              ))}
          </CFormSelect>
          <CFormInput
            className="mb-3"
            type="number"
            value={updateForm.experience_years || ""}
            onChange={(e) => handleUpdateChange("experience_years", e.target.value)}
            label="Experience (Years)"
          />
          <div className="mb-3">
            <label className="form-label">Bio</label>
            <CFormTextarea
              value={updateForm.bio || ""}
              onChange={(e) => handleUpdateChange("bio", e.target.value)}
              rows={6}
              placeholder="Enter trainer's bio or description..."
              style={{ minHeight: "120px", resize: "vertical" }}
            />
            <small className="text-muted">
              Characters: {updateForm.bio?.length || 0}
              {updateForm.bio && (
                <span className="ms-3">Lines: {updateForm.bio.split("\n").length}</span>
              )}
            </small>
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setUpdateModalVisible(false)}>
            Cancel
          </CButton>
          <CButton color="primary" disabled={isUpdateDisabled} onClick={handleUpdateSubmit}>
            Update
          </CButton>
        </CModalFooter>
      </CModal>

      {/* Delete Confirmation */}
      <ConfirmationModal
        visible={deleteModalVisible}
        onClose={() => setDeleteModalVisible(false)}
        onConfirm={handleDelete}
        title="Delete Trainer"
        message={
          <>
            Are you sure you want to delete{" "}
            <strong style={{ color: "red" }}>{selectedTrainer?.user?.name}</strong>?
          </>
        }
        confirmText="Delete"
        cancelText="Cancel"
        confirmColor="danger"
      />
    </CContainer>
  );
};

export default TrainerList;