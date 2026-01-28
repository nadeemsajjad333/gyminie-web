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
import {
  deleteClassApi,
  getClassesListApi,
  updateClassApi,
} from "../../api/classesApi";
import { getExerciseListApi } from "../../api/exerciseApi";
import { getTrainerListApi } from "../../api/trainerApi";
import ConfirmationModal from "../../components/ConfirmationModal";
import Loading from "../../components/Loading";
import "../../scss/style.scss";
import { useToast } from "../../utils/ToastContext";
import AddClass from "./AddClassModal";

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

const ClassList = () => {
  const { showToast } = useToast();

  const [filters, setFilters] = useState({
    name: "",
    date: "",
    trainer: "",
    exercise: "",
  });

  const debouncedFilters = useDebounce(filters, 400);

  const [appliedFilters, setAppliedFilters] = useState(filters);

  useEffect(() => {
    setAppliedFilters(debouncedFilters);
    setCurrentPage(1);
  }, [debouncedFilters]);

  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [currentPage, setCurrentPage] = useState(1);
  const [classes, setClasses] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(false);

  const itemsPerPage = 25;

  // Modal states
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [updateForm, setUpdateForm] = useState({});
  const [isUpdateDisabled, setIsUpdateDisabled] = useState(true);
  const [timeErrors, setTimeErrors] = useState({});

  // Get today's date in YYYY-MM-DD format
  const getTodayDate = () => new Date().toISOString().split("T")[0];

  // Get current time in HH:MM format
  const getCurrentTime = () => {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
  };

  // Calculate end time
  const calculateEndTime = (startTime, duration) => {
    if (!startTime || !duration) return "";
    try {
      const [hours, minutes] = startTime.split(":").map(Number);
      const totalMinutes = hours * 60 + minutes + Number(duration);
      const endHours = Math.floor(totalMinutes / 60);
      const endMinutes = totalMinutes % 60;
      return `${endHours.toString().padStart(2, "0")}:${endMinutes.toString().padStart(2, "0")}`;
    } catch {
      return "";
    }
  };

  // Validate time constraints
  const validateTimeConstraints = (date, startTime) => {
    const errors = {};
    const today = getTodayDate();
    const currentTime = getCurrentTime();

    if (date && date < today) {
      errors.date = "Cannot select a past date";
    }

    if (date === today && startTime && startTime < currentTime) {
      errors.startTime = "Cannot select a past time for today";
    }

    if (startTime) {
      const [hours] = startTime.split(":").map(Number);
      if (hours < 5 || hours > 22) {
        errors.startTime = "Start time should be between 05:00 and 22:00";
      }
    }

    return errors;
  };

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

  const getSortArrow = (key) => {
    if (sortConfig.key !== key) return "↕";
    return sortConfig.direction === "asc" ? "↑" : sortConfig.direction === "desc" ? "↓" : "↕";
  };

  // Reset filters
  const handleResetFilters = () => {
    const empty = { name: "", date: "", trainer: "", exercise: "" };
    setFilters(empty);
    // debounced → list updates automatically
  };

  // Filtering + Sorting
  const filteredData = useMemo(() => {
    let data = [...classes];

    data = data.filter((cls) => {
      return (
        (!appliedFilters.name ||
          cls.name?.toLowerCase().includes(appliedFilters.name.toLowerCase().trim())) &&
        (!appliedFilters.date ||
          cls.date?.includes(appliedFilters.date.trim())) &&
        (!appliedFilters.trainer ||
          cls.trainer?.user?.name
            ?.toLowerCase()
            .includes(appliedFilters.trainer.toLowerCase().trim())) &&
        (!appliedFilters.exercise ||
          cls.exercise?.name
            ?.toLowerCase()
            .includes(appliedFilters.exercise.toLowerCase().trim()))
      );
    });

    if (sortConfig.key && sortConfig.direction) {
      data.sort((a, b) => {
        let valA = a[sortConfig.key];
        let valB = b[sortConfig.key];

        if (sortConfig.key === "trainer") {
          valA = a.trainer?.user?.name || "";
          valB = b.trainer?.user?.name || "";
        } else if (sortConfig.key === "exercise") {
          valA = a.exercise?.name || "";
          valB = b.exercise?.name || "";
        }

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
  }, [classes, appliedFilters, sortConfig]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Time change handler (used in update modal)
  const handleTimeChange = (field, value) => {
    const newForm = { ...updateForm, [field]: value };

    if (field === "start_time" || field === "duration") {
      const startTime = field === "start_time" ? value : newForm.start_time;
      const duration = field === "duration" ? value : newForm.duration;
      if (startTime && duration) {
        newForm.end_time = calculateEndTime(startTime, duration);
      }
    }

    const errors = validateTimeConstraints(newForm.date, newForm.start_time);
    setTimeErrors(errors);

    setUpdateForm(newForm);
    setIsUpdateDisabled(false);
  };

  const validateUpdateForm = () => {
    const { exercise_id, trainer_id, date, start_time, duration, slots } = updateForm;
    if (!exercise_id || !trainer_id || !date || !start_time || !duration || !slots) return false;

    const errors = validateTimeConstraints(date, start_time);
    if (Object.keys(errors).length > 0) return false;

    if (Number(duration) <= 0 || Number(slots) <= 0) return false;

    return true;
  };

  const handleCloseAddModel = () => {
    setAddModalVisible(false);
    fetchClasses();
  };

  const handleOpenUpdateModal = (cls) => {
    setSelectedClass(cls);

    let endTime = cls.end_time?.slice(0, 5);
    if (!endTime && cls.start_time && cls.duration) {
      endTime = calculateEndTime(cls.start_time?.slice(0, 5), cls.duration);
    }

    const initialForm = {
      exercise_id: cls.exercise_id || "",
      trainer_id: cls.trainer_id || "",
      name: cls.name || "",
      description: cls.description || "",
      date: cls.date || "",
      start_time: cls.start_time?.slice(0, 5) || "",
      duration: cls.duration || 0,
      slots: cls.slots || 0,
      end_time: endTime || "",
      image: cls.image,
    };

    setUpdateForm(initialForm);

    const errors = validateTimeConstraints(cls.date, cls.start_time?.slice(0, 5));
    setTimeErrors(errors);

    setIsUpdateDisabled(true);
    setUpdateModalVisible(true);
  };

  const handleUpdateChange = (field, value) => {
    if (field === "start_time" || field === "duration" || field === "date") {
      handleTimeChange(field, value);
    } else {
      setUpdateForm((prev) => {
        const newForm = { ...prev, [field]: value };
        setIsUpdateDisabled(false);
        return newForm;
      });
    }
  };

  const handleUpdateSubmit = async () => {
    if (!validateUpdateForm()) {
      showToast("Please fix all validation errors", "danger");
      return;
    }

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
        prev.map((c) => (c.id === selectedClass.id ? { ...c, ...payload } : c))
      );

      setUpdateModalVisible(false);
      setTimeErrors({});
    } catch (err) {
      console.error(err);
      showToast("Failed to update class", "danger");
    }
  };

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
      {/* Filters – LIVE */}
      <CCard className="shadow-sm mb-4">
        <CCardBody>
          <CRow className="mb-3 g-3">
            <CCol md={3}>
              <CFormInput
                label="Name"
                placeholder="Search by Name..."
                value={filters.name}
                onChange={(e) => setFilters((prev) => ({ ...prev, name: e.target.value }))}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Date"
                type="date"
                value={filters.date}
                onChange={(e) => setFilters((prev) => ({ ...prev, date: e.target.value }))}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Trainer"
                placeholder="Search by Trainer..."
                value={filters.trainer}
                onChange={(e) => setFilters((prev) => ({ ...prev, trainer: e.target.value }))}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Exercise"
                placeholder="Search by Exercise..."
                value={filters.exercise}
                onChange={(e) => setFilters((prev) => ({ ...prev, exercise: e.target.value }))}
              />
            </CCol>
          </CRow>

          <CRow className="mb-3">
            <CCol className="d-flex gap-2">
              <CButton color="secondary" onClick={handleResetFilters}>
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
                Add Class
              </CButton>
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>

      {/* Table */}
      <CCard className="shadow-sm border-0">
        <CCardBody>
          {loading ? (
            <Loading text="Fetching Classes..." />
          ) : (
            <CTable hover responsive align="middle" className="mb-4 border rounded">
              <CTableHead>
                <CTableRow className="custom-table-header">
                  {["name", "date", "start_time", "duration", "slots"].map((key) => (
                    <CTableHeaderCell
                      key={key}
                      style={{ cursor: "pointer" }}
                      onClick={() => handleSort(key)}
                    >
                      {key.charAt(0).toUpperCase() + key.slice(1)}{" "}
                      {getSortArrow(key)}
                    </CTableHeaderCell>
                  ))}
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
                      <CTableDataCell>{cls.start_time?.slice(0, 5)}</CTableDataCell>
                      <CTableDataCell>{cls.duration} mins</CTableDataCell>
                      <CTableDataCell>{cls.slots}</CTableDataCell>
                      <CTableDataCell>{cls.trainer?.user?.name || "N/A"}</CTableDataCell>
                      <CTableDataCell>{cls.exercise?.name || "N/A"}</CTableDataCell>
                      <CTableDataCell>
                        <FaEdit
                          className="action-icons edit me-2 cursor-pointer"
                          onClick={() => handleOpenUpdateModal(cls)}
                        />
                        <FaTrash
                          className="action-icons delete cursor-pointer"
                          onClick={() => handleOpenDeleteModal(cls)}
                        />
                      </CTableDataCell>
                    </CTableRow>
                  ))
                ) : (
                  <CTableRow>
                    <CTableDataCell colSpan={8} className="text-center text-muted py-4">
                      No classes found.
                    </CTableDataCell>
                  </CTableRow>
                )}
              </CTableBody>
            </CTable>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-end mt-4">
              <CPagination aria-label="Class pagination">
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

      {/* Add Modal */}
      <CModal visible={addModalVisible} onClose={handleCloseAddModel} size="lg">
        <CModalHeader closeButton>
          <CModalTitle>Add Class</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <AddClass onClose={handleCloseAddModel} onSuccess={() => fetchClasses()} />
        </CModalBody>
      </CModal>

      {/* Update Modal */}
      <CModal visible={updateModalVisible} onClose={() => {
        setUpdateModalVisible(false);
        setTimeErrors({});
      }} size="lg">
        <CModalHeader closeButton>
          <CModalTitle>Update Class</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <div className="mb-3">
            <label className="form-label">Exercise</label>
            <CFormSelect
              value={updateForm.exercise_id || ""}
              onChange={(e) => handleUpdateChange("exercise_id", e.target.value)}
              required
            >
              <option value="">Select Exercise</option>
              {exercises.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.name}
                </option>
              ))}
            </CFormSelect>
            {!updateForm.exercise_id && (
              <div className="text-warning small mt-1">Please select an exercise</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Trainer</label>
            <CFormSelect
              value={updateForm.trainer_id || ""}
              onChange={(e) => handleUpdateChange("trainer_id", e.target.value)}
              required
            >
              <option value="">Select Trainer</option>
              {trainers.map((tr) => (
                <option key={tr.id} value={tr.id}>
                  {tr.user?.name}
                </option>
              ))}
            </CFormSelect>
            {!updateForm.trainer_id && (
              <div className="text-warning small mt-1">Please select a trainer</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Class Name</label>
            <CFormInput
              value={updateForm.name || ""}
              onChange={(e) => handleUpdateChange("name", e.target.value)}
              placeholder="Enter class name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <CFormTextarea
              value={updateForm.description || ""}
              onChange={(e) => handleUpdateChange("description", e.target.value)}
              placeholder="Enter class description"
              rows={5}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Date</label>
            <CFormInput
              type="date"
              value={updateForm.date || ""}
              onChange={(e) => handleUpdateChange("date", e.target.value)}
              min={getTodayDate()}
              required
              className={timeErrors.date ? "border-danger" : ""}
            />
            {timeErrors.date && (
              <div className="text-danger small mt-1">{timeErrors.date}</div>
            )}
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Start Time</label>
              <CFormInput
                type="time"
                value={updateForm.start_time || ""}
                onChange={(e) => handleUpdateChange("start_time", e.target.value)}
                required
                className={timeErrors.startTime ? "border-danger" : ""}
              />
              {timeErrors.startTime && (
                <div className="text-danger small mt-1">{timeErrors.startTime}</div>
              )}
            </div>
            <div className="col-md-6">
              <label className="form-label">Duration (minutes)</label>
              <CFormInput
                type="number"
                value={updateForm.duration || ""}
                onChange={(e) => handleUpdateChange("duration", e.target.value)}
                min="1"
                max="240"
                required
              />
              <small className="text-muted">Maximum 240 minutes (4 hours)</small>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">End Time</label>
            <CFormInput
              type="time"
              value={updateForm.end_time || ""}
              readOnly
              placeholder="Calculated automatically"
              className="bg-light"
            />
            <small className="text-muted">
              End time is calculated based on start time and duration
            </small>
          </div>

          <div className="mb-3">
            <label className="form-label">Available Slots</label>
            <CFormInput
              type="number"
              value={updateForm.slots || ""}
              onChange={(e) => handleUpdateChange("slots", e.target.value)}
              min="1"
              max="50"
              required
            />
            <small className="text-muted">Maximum 50 slots</small>
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton
            color="secondary"
            onClick={() => {
              setUpdateModalVisible(false);
              setTimeErrors({});
            }}
          >
            Cancel
          </CButton>
          <CButton
            color="primary"
            disabled={isUpdateDisabled || !validateUpdateForm()}
            onClick={handleUpdateSubmit}
          >
            Update Class
          </CButton>
        </CModalFooter>
      </CModal>

      {/* Delete Confirmation */}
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