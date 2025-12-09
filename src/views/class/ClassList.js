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
import {
  deleteClassApi,
  getClassesListApi,
  updateClassApi,
} from "../../api/classesApi";
import { getExerciseListApi } from "../../api/exerciseApi";
import { getTrainerListApi } from "../../api/trainerApi";
import ConfirmationModal from "../../components/ConfirmationModal";
import "../../scss/style.scss";
import { useToast } from "../../utils/ToastContext";
import AddClass from "./AddClassModal";

const ClassList = () => {
  const { showToast } = useToast();

  const [filters, setFilters] = useState({
    name: "",
    date: "",
    trainer: "",
    exercise: "",
  });
  const [appliedFilters, setAppliedFilters] = useState({ ...filters });
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [currentPage, setCurrentPage] = useState(1);
  const [classes, setClasses] = useState([]);
  // console.log('classes',classes)
  const [exercises, setExercises] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(false);

  const itemsPerPage = 5;

  // Modal states
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [updateForm, setUpdateForm] = useState({});
  const [isUpdateDisabled, setIsUpdateDisabled] = useState(true);

  // Fetch Classes
  const fetchClasses = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getClassesListApi();
      setClasses(res || []);
    } catch (err) {
      console.error(err);
      showToast("Failed to fetch classes", "danger");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  // Fetch dropdown data
  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const [exerciseRes, trainerRes] = await Promise.all([
          getExerciseListApi(),
          getTrainerListApi(),
        ]);
        setExercises(exerciseRes || []);
        setTrainers(trainerRes?.data || []);
      } catch (err) {
        console.error(err);
        showToast("Failed to fetch dropdown data", "danger");
      }
    };
    fetchDropdownData();
  }, [showToast]);

  useEffect(() => {
    fetchClasses();
  }, [fetchClasses]);

  // Sorting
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

  // Handle Search
  const handleSearch = () => {
    setAppliedFilters(filters);
    setCurrentPage(1);
  };

  // Handle Reset
  const handleResetFilters = () => {
    const empty = { name: "", date: "", trainer: "", exercise: "" };
    setFilters(empty);
    setAppliedFilters(empty);
    setCurrentPage(1);
  };

  const filteredData = useMemo(() => {
    let data = [...classes];
    data = data.filter((cls) => {
      return (
        (!appliedFilters.name ||
          cls.name?.toLowerCase().includes(appliedFilters.name.toLowerCase())) &&
        (!appliedFilters.date ||
          cls.date?.toLowerCase().includes(appliedFilters.date.toLowerCase())) &&
        (!appliedFilters.trainer ||
          cls.trainer?.user?.name
            ?.toLowerCase()
            .includes(appliedFilters.trainer.toLowerCase())) &&
        (!appliedFilters.exercise ||
          cls.exercise?.name
            ?.toLowerCase()
            .includes(appliedFilters.exercise.toLowerCase()))
      );
    });

    if (sortConfig.key && sortConfig.direction) {
      data.sort((a, b) => {
        let valA = a[sortConfig.key];
        let valB = b[sortConfig.key];
        if (typeof valA === "string") valA = valA.toLowerCase();
        if (typeof valB === "string") valB = valB.toLowerCase();
        if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
        if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return data;
  }, [classes, appliedFilters, sortConfig]);


  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getSortArrow = (key) => {
    if (sortConfig.key !== key) return "↕";
    return sortConfig.direction === "asc"
      ? "↑"
      : sortConfig.direction === "desc"
        ? "↓"
        : "↕";
  };

  // Add Class
  const handleCloseAddModel = () => {
    setAddModalVisible(false)
    fetchClasses()
  }

  // Open Update Modal
  const handleOpenUpdateModal = (cls) => {
    setSelectedClass(cls);
    setUpdateForm({
      exercise_id: cls.exercise_id || "",
      trainer_id: cls.trainer_id || "",
      name: cls.name || "",
      description: cls.description || "",
      date: cls.date || "",
      start_time: cls.start_time?.slice(0, 5) || "",
      duration: cls.duration || 0,
      slots: cls.slots || 0,
      end_time: cls.end_time?.slice(0, 5) || 0,
      image: cls.image
    });
    setIsUpdateDisabled(true);
    setUpdateModalVisible(true);
  };

  // Handle Update Changes
  const handleUpdateChange = (field, value) => {
    setUpdateForm((prev) => {
      const newForm = { ...prev, [field]: value };
      setIsUpdateDisabled(false);
      return newForm;
    });
  };

  // Submit Update
  const handleUpdateSubmit = async () => {
    try {
      const payload = {
        ...updateForm,
        exercise_id: Number(updateForm.exercise_id),
        trainer_id: Number(updateForm.trainer_id),
        duration: Number(updateForm.duration),
        slots: Number(updateForm.slots),
      };
      const resp = await updateClassApi(selectedClass.id, payload);
      showToast("Class updated successfully!", "success");
      setClasses((prev) =>
        prev.map((c) => (c.id === selectedClass.id ? resp : c))
      );
      setUpdateModalVisible(false);
    } catch (err) {
      console.error(err);
      showToast("Failed to update class", "danger");
    }
  };

  // Delete Class
  const handleOpenDeleteModal = (cls) => {
    setSelectedClass(cls);
    setDeleteModalVisible(true);
  };

  const handleDelete = async () => {
    try {
      await deleteClassApi(selectedClass.id);
      const updated = classes.filter((c) => c.id !== selectedClass.id);
      setClasses(updated);
      const newTotalPages = Math.ceil(updated.length / itemsPerPage);
      if (currentPage > newTotalPages) {
        setCurrentPage(newTotalPages || 1);
      }
      showToast("Class deleted successfully!", "success");
      setDeleteModalVisible(false);
    } catch (err) {
      console.error(err);
      showToast("Failed to delete class", "danger");
    }
  };

  return (
    <CContainer className="mt-4">
      {/* Filters */}
      <CCard className="shadow-sm mb-4">
        <CCardBody>
          <CRow className="mb-3">
            <CCol md={3}>
              <CFormInput
                label="Name"
                placeholder="Search by Name"
                value={filters.name}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    name: e.target.value,
                  }))
                }
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Date"
                type="date"
                value={filters.date}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    date: e.target.value,
                  }))
                }
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Trainer"
                placeholder="Search by Trainer"
                value={filters.trainer}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    trainer: e.target.value,
                  }))
                }
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Exercise"
                placeholder="Search by Exercise"
                value={filters.exercise}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    exercise: e.target.value,
                  }))
                }
              />
            </CCol>
          </CRow>
          <CRow className="mb-3">
            <CCol className="d-flex">
              <CButton
                color="primary"
                className="me-2"
                onClick={handleSearch}
              >
                Search
              </CButton>
              <CButton color="secondary" onClick={handleResetFilters}>
                Reset
              </CButton>
            </CCol>
            <CCol className="d-flex justify-content-end">
              <CButton color="primary" variant="outline" onClick={() => setAddModalVisible(true)}>
                <CIcon icon={cilUserFollow} className="me-2" />
                Add Class
              </CButton>
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>

      {/* Table */}
      <CCard className="shadow-sm border-0">
        <CCardBody>
          <CTable
            hover
            responsive
            align="middle"
            className="mb-4 border rounded"
          >
            <CTableHead>
              <CTableRow className="custom-table-header">
                {["name", "date", "start_time", "duration", "slots"].map(
                  (key) => (
                    <CTableHeaderCell
                      key={key}
                      style={{ cursor: "pointer" }}
                      onClick={() => handleSort(key)}
                    >
                      {key.charAt(0).toUpperCase() + key.slice(1)}{" "}
                      {getSortArrow(key)}
                    </CTableHeaderCell>
                  )
                )}
                <CTableHeaderCell>Trainer</CTableHeaderCell>
                <CTableHeaderCell>Exercise</CTableHeaderCell>
                <CTableHeaderCell>Actions</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {paginatedData.length > 0 ? (
                paginatedData.map((cls) => (
                  <CTableRow key={cls.id}>
                    <CTableDataCell>{cls.name}</CTableDataCell>
                    <CTableDataCell>{cls.date}</CTableDataCell>
                    <CTableDataCell>
                      {cls.start_time?.slice(0, 5)}
                    </CTableDataCell>
                    <CTableDataCell>{cls.duration} mins</CTableDataCell>
                    <CTableDataCell>{cls.slots}</CTableDataCell>
                    <CTableDataCell>
                      {cls.trainer?.user?.name || "N/A"}
                    </CTableDataCell>
                    <CTableDataCell>
                      {cls.exercise?.name || "N/A"}
                    </CTableDataCell>
                    <CTableDataCell>
                      <FaEdit
                        className="action-icons edit me-2"
                        onClick={() => handleOpenUpdateModal(cls)}
                      />
                      <FaTrash
                        className="action-icons delete"
                        onClick={() => handleOpenDeleteModal(cls)}
                      />
                    </CTableDataCell>
                  </CTableRow>
                ))
              ) : (
                <CTableRow>
                  <CTableDataCell
                    colSpan={8}
                    className="text-center text-muted"
                  >
                    No classes found.
                  </CTableDataCell>
                </CTableRow>
              )}
            </CTableBody>
          </CTable>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-end">
              <CPagination>
                <CPaginationItem
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                >
                  &laquo;
                </CPaginationItem>
                {Array.from({ length: totalPages }, (_, i) => (
                  <CPaginationItem
                    key={i}
                    active={i + 1 === currentPage}
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </CPaginationItem>
                ))}
                <CPaginationItem
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                >
                  &raquo;
                </CPaginationItem>
              </CPagination>
            </div>
          )}
        </CCardBody>
      </CCard>

      {/* Add Modal */}
      <CModal
        visible={addModalVisible}
        onClose={() => setAddModalVisible(false)}
        size="lg"
      >
        <CModalHeader closeButton>
          <CModalTitle>Add Class</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <AddClass
            onClose={handleCloseAddModel}
            onSuccess={(newClass) => console.log("Class added:", newClass)}
          />
        </CModalBody>
      </CModal>

      {/* Update Modal */}
      <CModal visible={updateModalVisible} onClose={() => setUpdateModalVisible(false)}>
        <CModalHeader>
          <CModalTitle>Update Class</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {/* Exercise Dropdown */}
          <CFormSelect
            className="mb-3"
            value={updateForm.exercise_id || ""}
            onChange={(e) => handleUpdateChange("exercise_id", e.target.value)}
            label="Exercise"
          >
            <option value="">Select Exercise</option>
            {exercises.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.name}
              </option>
            ))}
          </CFormSelect>

          {/* Trainer Dropdown */}
          <CFormSelect
            className="mb-3"
            value={updateForm.trainer_id || ""}
            onChange={(e) => handleUpdateChange("trainer_id", e.target.value)}
            label="Trainer"
          >
            <option value="">Select Trainer</option>
            {trainers.map((tr) => (
              <option key={tr.id} value={tr.id}>
                {tr.user?.name}
              </option>
            ))}
          </CFormSelect>

          <CFormInput
            className="mb-3"
            value={updateForm.name || ""}
            onChange={(e) => handleUpdateChange("name", e.target.value)}
            label="Class Name"
          />
          <CFormInput
            className="mb-3"
            value={updateForm.description || ""}
            onChange={(e) => handleUpdateChange("description", e.target.value)}
            label="Description"
          />
          <CFormInput
            className="mb-3"
            type="date"
            value={updateForm.date || ""}
            onChange={(e) => handleUpdateChange("date", e.target.value)}
            label="Date"
          />
          <CFormInput
            className="mb-3"
            type="time"
            value={updateForm.start_time || ""}
            onChange={(e) => handleUpdateChange("start_time", e.target.value)}
            label="Start Time"
          />
          <CFormInput
            className="mb-3"
            type="number"
            value={updateForm.duration || ""}
            onChange={(e) => handleUpdateChange("duration", e.target.value)}
            label="Duration (mins)"
          />
          <CFormInput
            className="mb-3"
            type="number"
            value={updateForm.slots || ""}
            onChange={(e) => handleUpdateChange("slots", e.target.value)}
            label="Slots"
          />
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

      {/* Delete Modal */}
      <ConfirmationModal
        visible={deleteModalVisible}
        onClose={() => setDeleteModalVisible(false)}
        onConfirm={handleDelete}
        title="Delete Class"
        message={
          <>
            Are you sure you want to delete{" "}
            <strong style={{ color: "red" }}>{selectedClass?.name}</strong>?
          </>
        }
        confirmText="Delete"
        cancelText="Cancel"
        confirmColor="danger"
      />
    </CContainer>
  );
};

export default ClassList;
