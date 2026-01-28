import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CFormInput,
  CFormSelect,
  CFormSwitch,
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
import { useEffect, useMemo, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import {
  deleteExerciseApi,
  getExerciseListApi,
  updateExerciseApi,
} from "../../api/exerciseApi";
import ConfirmationModal from "../../components/ConfirmationModal";
import Loading from "../../components/Loading";
import "../../scss/style.scss";
import { useToast } from "../../utils/ToastContext";
import AddExerciseModal from "./AddExerciseModal";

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

const ExerciseList = () => {
  const { showToast } = useToast();

  const [filters, setFilters] = useState({
    name: "",
    group: "",
    visibility: "",
    status: "",
  });

  const debouncedFilters = useDebounce(filters, 400);

  const [appliedFilters, setAppliedFilters] = useState(filters);

  useEffect(() => {
    setAppliedFilters(debouncedFilters);
    setCurrentPage(1);
  }, [debouncedFilters]);

  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [currentPage, setCurrentPage] = useState(1);
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(false);
  const itemsPerPage = 25;

  // Modals
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [updateForm, setUpdateForm] = useState({});
  const [isUpdateDisabled, setIsUpdateDisabled] = useState(true);

  // Fetch Exercises
  useEffect(() => {
    const fetchExercises = async () => {
      setLoading(true);
      try {
        const res = await getExerciseListApi();
        setExercises(res.data || res || []);
      } catch (err) {
        console.error("Failed to fetch exercises:", err);
        showToast("Failed to fetch exercises", "danger");
      } finally {
        setLoading(false);
      }
    };
    fetchExercises();
  }, [showToast]);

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

  const getSortArrow = (key) => {
    if (sortConfig.key !== key) return "↕";
    return sortConfig.direction === "asc" ? "↑" : sortConfig.direction === "desc" ? "↓" : "↕";
  };

  // Reset filters
  const handleReset = () => {
    const empty = { name: "", group: "", visibility: "", status: "" };
    setFilters(empty);
    // debounced → list updates automatically
  };

  // Filtering + Sorting
  const filteredData = useMemo(() => {
    let data = [...exercises];

    const trimmedFilters = {
      name: appliedFilters.name.trim().toLowerCase(),
      group: appliedFilters.group.trim().toLowerCase(),
      visibility: appliedFilters.visibility,
      status: appliedFilters.status,
    };

    data = data.filter((exercise) => {
      const exerciseName = exercise.name?.toLowerCase() || "";
      const exerciseGroup = exercise.group?.title?.toLowerCase() || "";

      const matchName = !trimmedFilters.name || exerciseName.includes(trimmedFilters.name);
      const matchGroup = !trimmedFilters.group || exerciseGroup.includes(trimmedFilters.group);

      const matchVisibility =
        !trimmedFilters.visibility || exercise.visibility === trimmedFilters.visibility;

      const matchStatus =
        !trimmedFilters.status ||
        (trimmedFilters.status === "active" && exercise.status === 1) ||
        (trimmedFilters.status === "inactive" && exercise.status === 0);

      return matchName && matchGroup && matchVisibility && matchStatus;
    });

    // Sorting
    if (sortConfig.key && sortConfig.direction) {
      data.sort((a, b) => {
        let valA = sortConfig.key === "group" ? a.group?.title : a[sortConfig.key];
        let valB = sortConfig.key === "group" ? b.group?.title : b[sortConfig.key];

        if (typeof valA === "string") valA = valA.toLowerCase();
        if (typeof valB === "string") valB = valB.toLowerCase();

        valA = valA ?? "";
        valB = valB ?? "";

        if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
        if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return data;
  }, [exercises, appliedFilters, sortConfig]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Status Toggle
  const handleStatusToggle = async (exercise) => {
    const newStatus = exercise.status === 1 ? 0 : 1;
    try {
      await updateExerciseApi(exercise.id, { ...exercise, status: newStatus });
      setExercises((prev) =>
        prev.map((e) => (e.id === exercise.id ? { ...e, status: newStatus } : e))
      );
      showToast(
        `Exercise "${exercise.name}" is now ${newStatus ? "Active" : "Inactive"}`,
        "success"
      );
    } catch (err) {
      console.error("Error updating status:", err);
      showToast("Failed to update status", "danger");
    }
  };

  // Update Modal
  const handleOpenUpdateModal = (exercise) => {
    setSelectedExercise(exercise);
    setUpdateForm({
      group_id: exercise.group_id || exercise.group?.id || "",
      name: exercise.name || "",
      description: exercise.description || "",
      visibility: exercise.visibility || "public",
      status: exercise.status === 1, // convert to boolean for switch
      amount: exercise.amount || 0,
      points: exercise.points || 0,
      duration: exercise.duration || 0,
    });
    setIsUpdateDisabled(true);
    setUpdateModalVisible(true);
  };

  const handleUpdateChange = (field, value) => {
    setUpdateForm((prev) => {
      const newForm = { ...prev, [field]: value };

      // Better comparison (status is boolean in form, 1/0 in data)
      const originalStatus = selectedExercise.status === 1;

      const isSame =
        newForm.name === selectedExercise?.name &&
        newForm.description === selectedExercise?.description &&
        newForm.visibility === selectedExercise?.visibility &&
        newForm.status === originalStatus &&
        Number(newForm.amount) === Number(selectedExercise?.amount) &&
        Number(newForm.points) === Number(selectedExercise?.points) &&
        Number(newForm.duration) === Number(selectedExercise?.duration) &&
        Number(newForm.group_id) === Number(selectedExercise?.group_id || selectedExercise?.group?.id);

      setIsUpdateDisabled(isSame);
      return newForm;
    });
  };

  const handleUpdateSubmit = async () => {
    try {
      // Convert status back to 1/0 before sending
      const payload = {
        ...updateForm,
        status: updateForm.status ? 1 : 0,
      };

      const resp = await updateExerciseApi(selectedExercise.id, payload);
      showToast(resp.message || "Exercise updated successfully", "success");

      setExercises((prev) =>
        prev.map((ex) =>
          ex.id === selectedExercise.id ? { ...ex, ...payload } : ex
        )
      );
      setUpdateModalVisible(false);
    } catch (err) {
      console.error("Update failed:", err);
      showToast("Failed to update exercise", "danger");
    }
  };

  // Delete
  const handleOpenDeleteModal = (exercise) => {
    setSelectedExercise(exercise);
    setDeleteModalVisible(true);
  };

  const handleDelete = async () => {
    try {
      const resp = await deleteExerciseApi(selectedExercise.id);
      showToast(resp.message || "Exercise deleted successfully", "success");

      setExercises((prev) => {
        const updated = prev.filter((ex) => ex.id !== selectedExercise.id);
        const newTotalPages = Math.ceil(updated.length / itemsPerPage);
        if (currentPage > newTotalPages) {
          setCurrentPage(newTotalPages || 1);
        }
        return updated;
      });

      setDeleteModalVisible(false);
    } catch (err) {
      console.error("Delete failed:", err);
      showToast("Failed to delete exercise", "danger");
    }
  };

  // Pagination with ellipsis
  const getPageNumbers = (current, total) => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = 1; i <= total; i++) {
      if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
        range.push(i);
      }
    }

    let prev = null;
    for (let i of range) {
      if (prev !== null) {
        if (i - prev === 2) rangeWithDots.push(prev + 1);
        else if (i - prev !== 1) rangeWithDots.push("...");
      }
      rangeWithDots.push(i);
      prev = i;
    }
    return rangeWithDots;
  };

  return (
    <CContainer className="mt-4">
      {/* Filters – LIVE */}
      <CCard className="mb-4 shadow-sm">
        <CCardBody>
          <CRow className="mb-3 g-3">
            <CCol md={3}>
              <CFormInput
                label="Name"
                placeholder="Search by name..."
                value={filters.name}
                onChange={(e) => setFilters((prev) => ({ ...prev, name: e.target.value }))}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Group"
                placeholder="Search by group..."
                value={filters.group}
                onChange={(e) => setFilters((prev) => ({ ...prev, group: e.target.value }))}
              />
            </CCol>
            <CCol md={3}>
              <CFormSelect
                label="Visibility"
                value={filters.visibility}
                onChange={(e) => setFilters((prev) => ({ ...prev, visibility: e.target.value }))}
              >
                <option value="">All Visibility</option>
                <option value="public">Public</option>
                <option value="private">Private</option>
              </CFormSelect>
            </CCol>
            <CCol md={3}>
              <CFormSelect
                label="Status"
                value={filters.status}
                onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value }))}
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </CFormSelect>
            </CCol>
          </CRow>

          <CRow className="mb-3">
            <CCol className="d-flex gap-2">
              <CButton color="secondary" onClick={handleReset}>
                Reset
              </CButton>
            </CCol>
            <CCol className="d-flex justify-content-end">
              <AddExerciseModal />
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>

      {/* Table */}
      <CCard className="shadow-sm border-0">
        <CCardBody>
          {loading ? (
            <Loading text="Fetching Exercises..." />
          ) : (
            <CTable hover responsive align="middle" className="mb-4 border rounded">
              <CTableHead>
                <CTableRow className="custom-table-header">
                  {["name", "group", "visibility", "status", "amount", "points", "duration"].map(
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
                  <CTableHeaderCell>Actions</CTableHeaderCell>
                </CTableRow>
              </CTableHead>

              <CTableBody>
                {paginatedData.length > 0 ? (
                  paginatedData.map((exercise) => (
                    <CTableRow key={exercise.id}>
                      <CTableDataCell>{exercise.name}</CTableDataCell>
                      <CTableDataCell>{exercise.group?.title || "-"}</CTableDataCell>
                      <CTableDataCell>{exercise.visibility}</CTableDataCell>
                      <CTableDataCell>
                        <CFormSwitch
                          checked={exercise.status === 1}
                          onChange={() => handleStatusToggle(exercise)}
                          label={exercise.status === 1 ? "Active" : "Inactive"}
                        />
                      </CTableDataCell>
                      <CTableDataCell>{exercise.amount}</CTableDataCell>
                      <CTableDataCell>{exercise.points}</CTableDataCell>
                      <CTableDataCell>{exercise.duration} min</CTableDataCell>
                      <CTableDataCell>
                        <FaEdit
                          className="action-icons edit me-2 cursor-pointer"
                          onClick={() => handleOpenUpdateModal(exercise)}
                        />
                        <FaTrash
                          className="action-icons delete cursor-pointer"
                          onClick={() => handleOpenDeleteModal(exercise)}
                        />
                      </CTableDataCell>
                    </CTableRow>
                  ))
                ) : (
                  <CTableRow>
                    <CTableDataCell colSpan={8} className="text-center text-muted py-4">
                      No exercises found.
                    </CTableDataCell>
                  </CTableRow>
                )}
              </CTableBody>
            </CTable>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-end mt-4">
              <CPagination aria-label="Exercise pagination">
                <CPaginationItem
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(1)}
                >
                  First
                </CPaginationItem>

                <CPaginationItem
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                >
                  Previous
                </CPaginationItem>

                {getPageNumbers(currentPage, totalPages).map((page, index) =>
                  page === "..." ? (
                    <CPaginationItem key={`dots-${index}`} disabled>
                      ...
                    </CPaginationItem>
                  ) : (
                    <CPaginationItem
                      key={page}
                      active={page === currentPage}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </CPaginationItem>
                  )
                )}

                <CPaginationItem
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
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
        </CCardBody>
      </CCard>

      {/* Update Modal */}
      <CModal visible={updateModalVisible} onClose={() => setUpdateModalVisible(false)} size="lg">
        <CModalHeader>
          <CModalTitle>Update Exercise</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CFormInput
            className="mb-3"
            value={updateForm.name || ""}
            onChange={(e) => handleUpdateChange("name", e.target.value)}
            label="Name"
          />
          <CFormTextarea
            className="mb-3"
            value={updateForm.description || ""}
            onChange={(e) => handleUpdateChange("description", e.target.value)}
            rows={8}
            placeholder="Enter detailed description..."
            style={{
              minHeight: "150px",
              resize: "vertical",
              lineHeight: "1.5",
            }}
          />
          <CFormSelect
            className="mb-3"
            value={updateForm.visibility || "public"}
            onChange={(e) => handleUpdateChange("visibility", e.target.value)}
            label="Visibility"
          >
            <option value="public">Public</option>
            <option value="private">Private</option>
          </CFormSelect>

          <CFormSwitch
            className="mb-3"
            label={updateForm.status ? "Active" : "Inactive"}
            checked={updateForm.status}
            onChange={(e) => handleUpdateChange("status", e.target.checked)}
          />

          <CFormInput
            className="mb-3"
            type="number"
            value={updateForm.amount || ""}
            onChange={(e) => handleUpdateChange("amount", e.target.value)}
            label="Amount"
          />
          <CFormInput
            className="mb-3"
            type="number"
            value={updateForm.points || ""}
            onChange={(e) => handleUpdateChange("points", e.target.value)}
            label="Points"
          />
          <CFormInput
            className="mb-3"
            type="number"
            value={updateForm.duration || ""}
            onChange={(e) => handleUpdateChange("duration", e.target.value)}
            label="Duration (mins)"
          />
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setUpdateModalVisible(false)}>
            Cancel
          </CButton>
          <CButton
            color="primary"
            disabled={isUpdateDisabled}
            onClick={handleUpdateSubmit}
          >
            Update
          </CButton>
        </CModalFooter>
      </CModal>

      {/* Delete Confirmation */}
      <ConfirmationModal
        visible={deleteModalVisible}
        onClose={() => setDeleteModalVisible(false)}
        onConfirm={handleDelete}
        title="Delete Exercise"
        message={
          <>
            Are you sure you want to delete{" "}
            <strong style={{ color: "red" }}>{selectedExercise?.name}</strong>?
          </>
        }
        confirmText="Delete"
        cancelText="Cancel"
        confirmColor="danger"
      />
    </CContainer>
  );
};

export default ExerciseList;