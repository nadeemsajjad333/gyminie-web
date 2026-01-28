import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CFormInput,
  CFormSelect,
  CFormSwitch,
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
  deleteGroupApi,
  getGroupListApi,
  updateGroupApi,
} from "../../api/groupApi";
import ConfirmationModal from "../../components/ConfirmationModal";
import Loading from "../../components/Loading";
import "../../scss/style.scss";
import { useToast } from "../../utils/ToastContext";
import AddGroupModal from "./AddGroupModal";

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

const GroupList = () => {
  const { showToast } = useToast();

  const [filters, setFilters] = useState({
    title: "",
    type: "",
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
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(false);

  const itemsPerPage = 25;

  // Modal states
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [updateForm, setUpdateForm] = useState({});
  const [isUpdateDisabled, setIsUpdateDisabled] = useState(true);

  // Fetch Groups
  useEffect(() => {
    const fetchGroups = async () => {
      setLoading(true);
      try {
        const res = await getGroupListApi();
        setGroups(res.data || res || []);
      } catch (err) {
        console.error("Error fetching groups:", err);
        showToast("Failed to fetch groups", "danger");
      } finally {
        setLoading(false);
      }
    };
    fetchGroups();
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
    const empty = { title: "", type: "", status: "" };
    setFilters(empty);
    // debounced → list updates automatically
  };

  // Filtering + Sorting
  const filteredData = useMemo(() => {
    let data = [...groups];

    data = data.filter((group) => {
      const matchTitle =
        !appliedFilters.title ||
        group.title?.toLowerCase().includes(appliedFilters.title.toLowerCase().trim());

      const matchType =
        !appliedFilters.type ||
        group.type?.toLowerCase().includes(appliedFilters.type.toLowerCase().trim());

      const matchStatus =
        !appliedFilters.status ||
        (appliedFilters.status === "active" && group.status === 1) ||
        (appliedFilters.status === "inactive" && group.status === 0);

      return matchTitle && matchType && matchStatus;
    });

    if (sortConfig.key && sortConfig.direction) {
      data.sort((a, b) => {
        let valA = a[sortConfig.key];
        let valB = b[sortConfig.key];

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
  }, [groups, appliedFilters, sortConfig]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Status Toggle
  const handleStatusToggle = async (group) => {
    const newStatus = group.status === 1 ? 0 : 1;
    try {
      await updateGroupApi(group.id, { ...group, status: newStatus });
      setGroups((prev) =>
        prev.map((g) => (g.id === group.id ? { ...g, status: newStatus } : g))
      );
      showToast(
        `Group "${group.title}" is now ${newStatus ? "Active" : "Inactive"}`,
        "success"
      );
    } catch (err) {
      console.error("Error updating status:", err);
      showToast("Failed to update status", "danger");
    }
  };

  // Update Modal
  const handleOpenUpdateModal = (group) => {
    setSelectedGroup(group);
    setUpdateForm({
      title: group.title || "",
      type: group.type || "",
      status: group.status === 1 ? "active" : "inactive",
    });
    setIsUpdateDisabled(true);
    setUpdateModalVisible(true);
  };

  const handleUpdateChange = (field, value) => {
    setUpdateForm((prev) => {
      const newForm = { ...prev, [field]: value };

      const originalStatus = selectedGroup.status === 1 ? "active" : "inactive";

      const isSame =
        newForm.title === selectedGroup?.title &&
        newForm.type === selectedGroup?.type &&
        newForm.status === originalStatus;

      setIsUpdateDisabled(isSame);
      return newForm;
    });
  };

  const handleUpdateSubmit = async () => {
    try {
      const payload = {
        ...updateForm,
        status: updateForm.status === "active" ? 1 : 0,
      };

      await updateGroupApi(selectedGroup.id, payload);
      showToast("Group updated successfully", "success");

      setGroups((prev) =>
        prev.map((g) => (g.id === selectedGroup.id ? { ...g, ...payload } : g))
      );

      setUpdateModalVisible(false);
    } catch (err) {
      console.error("Error updating group:", err);
      showToast("Failed to update group", "danger");
    }
  };

  // Delete
  const handleOpenDeleteModal = (group) => {
    setSelectedGroup(group);
    setDeleteModalVisible(true);
  };

  const handleDelete = async () => {
    try {
      await deleteGroupApi(selectedGroup.id);
      setGroups((prev) => {
        const updated = prev.filter((g) => g.id !== selectedGroup.id);
        const newTotalPages = Math.ceil(updated.length / itemsPerPage);
        if (currentPage > newTotalPages) {
          setCurrentPage(newTotalPages || 1);
        }
        return updated;
      });
      showToast("Group deleted successfully", "success");
      setDeleteModalVisible(false);
    } catch (err) {
      console.error("Error deleting group:", err);
      showToast("Failed to delete group", "danger");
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
            <CCol md={4}>
              <CFormInput
                label="Title"
                placeholder="Search by Title..."
                value={filters.title}
                onChange={(e) => setFilters((prev) => ({ ...prev, title: e.target.value }))}
              />
            </CCol>
            <CCol md={4}>
              <CFormInput
                label="Type"
                placeholder="Search by Type..."
                value={filters.type}
                onChange={(e) => setFilters((prev) => ({ ...prev, type: e.target.value }))}
              />
            </CCol>
            <CCol md={4}>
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
              <AddGroupModal refreshList={setGroups} />
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>

      {/* Table */}
      <CCard className="shadow-sm border-0">
        <CCardBody>
          {loading ? (
            <Loading text="Fetching Groups..." />
          ) : (
            <CTable hover responsive align="middle" className="mb-4 border rounded">
              <CTableHead>
                <CTableRow className="custom-table-header">
                  {["title", "type", "status"].map((key) => (
                    <CTableHeaderCell
                      key={key}
                      style={{ cursor: "pointer" }}
                      onClick={() => handleSort(key)}
                    >
                      {key.charAt(0).toUpperCase() + key.slice(1)}{" "}
                      {getSortArrow(key)}
                    </CTableHeaderCell>
                  ))}
                  <CTableHeaderCell>Actions</CTableHeaderCell>
                </CTableRow>
              </CTableHead>

              <CTableBody>
                {paginatedData.length > 0 ? (
                  paginatedData.map((group) => (
                    <CTableRow key={group.id}>
                      <CTableDataCell>{group.title}</CTableDataCell>
                      <CTableDataCell>{group.type}</CTableDataCell>
                      <CTableDataCell>
                        <CFormSwitch
                          checked={group.status === 1}
                          onChange={() => handleStatusToggle(group)}
                          label={group.status === 1 ? "Active" : "Inactive"}
                        />
                      </CTableDataCell>
                      <CTableDataCell>
                        <FaEdit
                          className="action-icons edit me-2 cursor-pointer"
                          onClick={() => handleOpenUpdateModal(group)}
                        />
                        <FaTrash
                          className="action-icons delete cursor-pointer"
                          onClick={() => handleOpenDeleteModal(group)}
                        />
                      </CTableDataCell>
                    </CTableRow>
                  ))
                ) : (
                  <CTableRow>
                    <CTableDataCell colSpan={5} className="text-center text-muted py-4">
                      No groups found.
                    </CTableDataCell>
                  </CTableRow>
                )}
              </CTableBody>
            </CTable>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-end mt-4">
              <CPagination aria-label="Group pagination">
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
          <CModalTitle>Update Group</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CFormInput
            className="mb-3"
            value={updateForm.title || ""}
            onChange={(e) => handleUpdateChange("title", e.target.value)}
            label="Title"
          />
          <CFormInput
            className="mb-3"
            value={updateForm.type || ""}
            onChange={(e) => handleUpdateChange("type", e.target.value)}
            label="Type"
          />
          <CFormSelect
            className="mb-3"
            value={updateForm.status || "active"}
            onChange={(e) => handleUpdateChange("status", e.target.value)}
            label="Status"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </CFormSelect>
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
        title="Delete Group"
        message={
          <>
            Are you sure you want to delete{" "}
            <strong style={{ color: "red" }}>{selectedGroup?.title}</strong>?
          </>
        }
        confirmText="Delete"
        cancelText="Cancel"
        confirmColor="danger"
      />
    </CContainer>
  );
};

export default GroupList;