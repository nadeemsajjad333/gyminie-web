import { cibDropbox } from "@coreui/icons";
import CIcon from "@coreui/icons-react";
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
import "rc-slider/assets/index.css";
import { useEffect, useMemo, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import {
  deletePackageApi,
  getPackageListApi,
  updatePackageApi,
} from "../../api/packageApi";
import { getTypeListApi } from "../../api/typeApi";
import ConfirmationModal from "../../components/ConfirmationModal";
import Loading from "../../components/Loading";
import "../../scss/style.scss";
import { useToast } from "../../utils/ToastContext";
import AddPackages from "./AddPackageModal";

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

const PackagesList = () => {
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [packages, setPackages] = useState([]);
  const [types, setTypes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 25;

  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [expandedDescId, setExpandedDescId] = useState(null);

  // Live filters (user is typing here)
  const [filters, setFilters] = useState({
    name: "",
    type: "",
    price: "",
    description: "",
    minClasses: 0,
    maxClasses: "",
    minDuration: 0,
    maxDuration: "",
    minClassesPerDay: 0,
    maxClassesPerDay: "",
  });

  // Debounced version used for actual filtering
  const debouncedFilters = useDebounce(filters, 400);

  // Applied filters (what actually filters the table)
  const [appliedFilters, setAppliedFilters] = useState(filters);

  useEffect(() => {
    setAppliedFilters(debouncedFilters);
    setCurrentPage(1);
  }, [debouncedFilters]);

  // Modal states
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [updateForm, setUpdateForm] = useState({});
  const [isUpdateDisabled, setIsUpdateDisabled] = useState(true);
  const [loading, setLoading] = useState(false);

  // Fetch packages
  const fetchPackages = async () => {
    setLoading(true);
    try {
      const res = await getPackageListApi();
      setPackages(res?.data || []);
    } catch (err) {
      console.error("Error fetching packages:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDropdown = async () => {
    try {
      const res = await getTypeListApi();
      setTypes(res || []);
    } catch (err) {
      console.error("Error fetching package types:", err);
    }
  };

  useEffect(() => {
    fetchPackages();
    fetchDropdown();
  }, []);

  // ─── SORTING ─────────────────────────────────────────────────────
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

  // ─── FILTERING + SORTING ─────────────────────────────────────────
  const filteredData = useMemo(() => {
    let data = [...packages];

    data = data.filter((pkg) => {
      const nameMatch = pkg.name?.toLowerCase().includes(appliedFilters.name.toLowerCase().trim());
      const typeMatch = pkg.type?.title?.toLowerCase().includes(appliedFilters.type.toLowerCase().trim()) || !appliedFilters.type;
      const priceMatch = appliedFilters.price
        ? pkg.price?.toString().includes(appliedFilters.price.trim())
        : true;
      const descMatch = pkg.description?.toLowerCase().includes(appliedFilters.description.toLowerCase().trim()) || !appliedFilters.description;

      const classes = Number(pkg.total_classes) || 0;
      const duration = Number(pkg.duration) || 0;
      const classesPerDay = Number(pkg.classes_per_day) || 0;

      const classesOk =
        classes >= appliedFilters.minClasses &&
        (appliedFilters.maxClasses === "" || classes <= Number(appliedFilters.maxClasses));

      const durationOk =
        duration >= appliedFilters.minDuration &&
        (appliedFilters.maxDuration === "" || duration <= Number(appliedFilters.maxDuration));

      const classesPerDayOk =
        classesPerDay >= appliedFilters.minClassesPerDay &&
        (appliedFilters.maxClassesPerDay === "" || classesPerDay <= Number(appliedFilters.maxClassesPerDay));

      return nameMatch && typeMatch && priceMatch && descMatch && classesOk && durationOk && classesPerDayOk;
    });

    // Sorting
    if (sortConfig.key && sortConfig.direction) {
      data.sort((a, b) => {
        let valA, valB;

        if (sortConfig.key.includes(".")) {
          const keys = sortConfig.key.split(".");
          valA = a;
          valB = b;
          for (const k of keys) {
            valA = valA?.[k];
            valB = valB?.[k];
          }
        } else {
          valA = a[sortConfig.key];
          valB = b[sortConfig.key];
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
  }, [packages, appliedFilters, sortConfig]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ─── RESET ───────────────────────────────────────────────────────
  const handleReset = () => {
    const reset = {
      name: "",
      type: "",
      price: "",
      description: "",
      minClasses: 0,
      maxClasses: "",
      minDuration: 0,
      maxDuration: "",
      minClassesPerDay: 0,
      maxClassesPerDay: "",
    };
    setFilters(reset);
    // debounced → list will reset automatically
  };

  // ─── STATUS TOGGLE ───────────────────────────────────────────────
  const handleToggleStatus = async (pkg) => {
    const newStatus = pkg.status === 1 ? 0 : 1;
    try {
      const updated = { ...pkg, status: newStatus };
      await updatePackageApi(pkg.id, updated);
      showToast("Status updated successfully", "success");
      setPackages((prev) =>
        prev.map((p) => (p.id === pkg.id ? { ...p, status: newStatus } : p))
      );
    } catch (err) {
      console.error("Error toggling status:", err);
      showToast("Failed to update status", "danger");
    }
  };

  // ─── MODALS ──────────────────────────────────────────────────────
  const handleCloseAddModel = () => {
    setAddModalVisible(false);
    fetchPackages();
  };

  const handleOpenUpdateModal = (pkg) => {
    setSelectedPackage(pkg);
    setUpdateForm({
      type_id: pkg.type_id || "",
      name: pkg.name || "",
      description: pkg.description || "",
      duration: pkg.duration || 0,
      total_classes: pkg.total_classes || 0,
      classes_per_day: pkg.classes_per_day || 0,
      price: pkg.price || "",
      status: pkg.status,
    });
    setIsUpdateDisabled(true);
    setUpdateModalVisible(true);
  };

  const handleUpdateChange = (field, value) => {
    setUpdateForm((prev) => {
      const newForm = { ...prev, [field]: value };

      // Improved comparison (more reliable than full JSON.stringify)
      const isSame =
        newForm.name === selectedPackage?.name &&
        newForm.description === selectedPackage?.description &&
        Number(newForm.duration) === Number(selectedPackage?.duration) &&
        Number(newForm.total_classes) === Number(selectedPackage?.total_classes) &&
        Number(newForm.classes_per_day) === Number(selectedPackage?.classes_per_day) &&
        newForm.price === selectedPackage?.price &&
        Number(newForm.type_id) === Number(selectedPackage?.type_id) &&
        Number(newForm.status) === Number(selectedPackage?.status);

      setIsUpdateDisabled(isSame);
      return newForm;
    });
  };

  const handleUpdateSubmit = async () => {
    try {
      const resp = await updatePackageApi(selectedPackage.id, updateForm);
      showToast(resp.message || "Package updated", "success");
      fetchPackages();
      setUpdateModalVisible(false);
    } catch (err) {
      console.error("Error updating package:", err);
      showToast("Update failed", "danger");
    }
  };

  const handleOpenDeleteModal = (pkg) => {
    setSelectedPackage(pkg);
    setDeleteModalVisible(true);
  };

  const handleDelete = async () => {
    try {
      const resp = await deletePackageApi(selectedPackage.id);
      showToast(resp.message || "Package deleted", "success");
      setPackages((prev) => prev.filter((p) => p.id !== selectedPackage.id));
      setDeleteModalVisible(false);
    } catch (err) {
      console.error("Error deleting package:", err);
      showToast("Delete failed", "danger");
    }
  };

  // ─── PAGINATION HELPERS ──────────────────────────────────────────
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
      {/* Filters – LIVE SEARCH */}
      <CCard className="mb-4 shadow-sm">
        <CCardBody>
          <CRow className="mb-3 g-3">
            <CCol md={3}>
              <CFormInput
                label="Name"
                placeholder="Search Name..."
                value={filters.name}
                onChange={(e) => setFilters((f) => ({ ...f, name: e.target.value }))}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Type"
                placeholder="Search Type..."
                value={filters.type}
                onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value }))}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                type="number"
                label="Price"
                placeholder="Search Price..."
                value={filters.price}
                onChange={(e) => setFilters((f) => ({ ...f, price: e.target.value }))}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Description"
                placeholder="Search in description..."
                value={filters.description}
                onChange={(e) => setFilters((f) => ({ ...f, description: e.target.value }))}
              />
            </CCol>
          </CRow>

          <CRow className="mb-4 g-3">
            <CCol md={4}>
              <label className="form-label">Total Classes Range</label>
              <CRow className="g-2">
                <CCol>
                  <CFormInput
                    type="number"
                    placeholder="Min"
                    value={filters.minClasses}
                    onChange={(e) => setFilters((f) => ({ ...f, minClasses: Number(e.target.value) || 0 }))}
                  />
                </CCol>
                <CCol>
                  <CFormInput
                    type="number"
                    placeholder="Max (optional)"
                    value={filters.maxClasses}
                    onChange={(e) => setFilters((f) => ({ ...f, maxClasses: e.target.value === "" ? "" : e.target.value }))}
                  />
                </CCol>
              </CRow>
            </CCol>

            <CCol md={4}>
              <label className="form-label">Duration Range (days)</label>
              <CRow className="g-2">
                <CCol>
                  <CFormInput
                    type="number"
                    placeholder="Min"
                    value={filters.minDuration}
                    onChange={(e) => setFilters((f) => ({ ...f, minDuration: Number(e.target.value) || 0 }))}
                  />
                </CCol>
                <CCol>
                  <CFormInput
                    type="number"
                    placeholder="Max (optional)"
                    value={filters.maxDuration}
                    onChange={(e) => setFilters((f) => ({ ...f, maxDuration: e.target.value === "" ? "" : e.target.value }))}
                  />
                </CCol>
              </CRow>
            </CCol>

            <CCol md={4}>
              <label className="form-label">Classes Per Day Range</label>
              <CRow className="g-2">
                <CCol>
                  <CFormInput
                    type="number"
                    placeholder="Min"
                    value={filters.minClassesPerDay}
                    onChange={(e) => setFilters((f) => ({ ...f, minClassesPerDay: Number(e.target.value) || 0 }))}
                  />
                </CCol>
                <CCol>
                  <CFormInput
                    type="number"
                    placeholder="Max (optional)"
                    value={filters.maxClassesPerDay}
                    onChange={(e) => setFilters((f) => ({ ...f, maxClassesPerDay: e.target.value === "" ? "" : e.target.value }))}
                  />
                </CCol>
              </CRow>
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
                <CIcon icon={cibDropbox} className="me-2" />
                Add Package
              </CButton>
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>

      {/* Table */}
      <CCard className="shadow-sm border-0">
        <CCardBody>
          {loading ? (
            <Loading text="Fetching Packages..." />
          ) : (
            <CTable hover responsive align="middle" className="mb-4 border rounded">
              <CTableHead>
                <CTableRow className="custom-table-header">
                  {[
                    { key: "name", label: "Name" },
                    { key: "type.title", label: "Package Type" },
                    { key: "price", label: "Price" },
                    { key: "total_classes", label: "Total Classes" },
                    { key: "classes_per_day", label: "Classes Per Day" },
                    { key: "description", label: "Description" },
                    { key: "duration", label: "Duration" },
                  ].map((col) => (
                    <CTableHeaderCell
                      key={col.key}
                      style={{ cursor: "pointer", whiteSpace: "nowrap" }}
                      onClick={() => handleSort(col.key)}
                    >
                      {col.label} <span className="ms-1">{getSortArrow(col.key)}</span>
                    </CTableHeaderCell>
                  ))}
                  <CTableHeaderCell style={{ whiteSpace: "nowrap" }}>Status</CTableHeaderCell>
                  <CTableHeaderCell style={{ whiteSpace: "nowrap" }}>Actions</CTableHeaderCell>
                </CTableRow>
              </CTableHead>

              <CTableBody>
                {paginatedData.length > 0 ? (
                  paginatedData.map((pkg) => (
                    <CTableRow key={pkg.id}>
                      <CTableDataCell>{pkg.name}</CTableDataCell>
                      <CTableDataCell>{pkg.type?.title}</CTableDataCell>
                      <CTableDataCell>{pkg.price}</CTableDataCell>
                      <CTableDataCell>{pkg.total_classes}</CTableDataCell>
                      <CTableDataCell>{pkg.classes_per_day}</CTableDataCell>
                      <CTableDataCell style={{ maxWidth: "300px", wordBreak: "break-word" }}>
                        {pkg.description ? (
                          <div>
                            {expandedDescId === pkg.id ? (
                              <>
                                {pkg.description.split('\n').map((line, i) => (
                                  <p key={i} style={{ margin: "0.25rem 0" }}>
                                    {line || <br />}
                                  </p>
                                ))}
                                <br />
                                <a
                                  href="#"
                                  onClick={(e) => { e.preventDefault(); setExpandedDescId(null); }}
                                  className="text-primary"
                                  style={{ fontSize: "0.9em", cursor: "pointer" }}
                                >
                                  See less
                                </a>
                              </>
                            ) : (
                              <>
                                {pkg.description.length > 80
                                  ? pkg.description.substring(0, 80) + "..."
                                  : pkg.description}
                                {pkg.description.length > 80 && (
                                  <a
                                    href="#"
                                    onClick={(e) => { e.preventDefault(); setExpandedDescId(pkg.id); }}
                                    className="text-primary"
                                    style={{ fontSize: "0.9em", cursor: "pointer" }}
                                  >
                                    {" "}See more
                                  </a>
                                )}
                              </>
                            )}
                          </div>
                        ) : (
                          <em className="text-muted">No description</em>
                        )}
                      </CTableDataCell>
                      <CTableDataCell>{pkg.duration} days</CTableDataCell>
                      <CTableDataCell>
                        <CFormSwitch
                          checked={pkg.status === 1}
                          onChange={() => handleToggleStatus(pkg)}
                          label={pkg.status === 1 ? "Active" : "Inactive"}
                        />
                      </CTableDataCell>
                      <CTableDataCell>
                        <FaEdit
                          className="action-icons edit me-2"
                          onClick={() => handleOpenUpdateModal(pkg)}
                        />
                        <FaTrash
                          className="action-icons delete"
                          onClick={() => handleOpenDeleteModal(pkg)}
                        />
                      </CTableDataCell>
                    </CTableRow>
                  ))
                ) : (
                  <CTableRow>
                    <CTableDataCell colSpan={9} className="text-center text-muted py-4">
                      No packages found.
                    </CTableDataCell>
                  </CTableRow>
                )}
              </CTableBody>
            </CTable>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-end mt-4">
              <CPagination aria-label="Package pagination">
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
          <CModalTitle>Add New Package</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <AddPackages
            onClose={() => setAddModalVisible(false)}
            onSuccess={() => fetchPackages()}
          />
        </CModalBody>
      </CModal>

      {/* Update Modal */}
      <CModal visible={updateModalVisible} onClose={() => setUpdateModalVisible(false)} size="lg">
        <CModalHeader>
          <CModalTitle>Update Package</CModalTitle>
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
            rows={6}
            placeholder="Enter Description"
            style={{ minHeight: "120px", resize: "vertical" }}
          />
          <CFormInput
            className="mb-3"
            type="number"
            value={updateForm.duration || ""}
            onChange={(e) => handleUpdateChange("duration", e.target.value)}
            label="Duration (days)"
          />
          <CFormInput
            className="mb-3"
            type="number"
            value={updateForm.total_classes || ""}
            onChange={(e) => handleUpdateChange("total_classes", e.target.value)}
            label="Total Classes"
          />
          <CFormInput
            className="mb-3"
            type="number"
            value={updateForm.price || ""}
            onChange={(e) => handleUpdateChange("price", e.target.value)}
            label="Price"
          />
          <CFormSelect
            className="mb-3"
            value={updateForm.type_id || ""}
            onChange={(e) => handleUpdateChange("type_id", e.target.value)}
            label="Package Type"
          >
            <option value="">Select Package Type</option>
            {types.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.title}
              </option>
            ))}
          </CFormSelect>

          {/* Optional: status switch in update modal */}
          <div className="mb-3">
            <label className="form-label">Status</label>
            <CFormSwitch
              checked={updateForm.status === 1}
              onChange={() => handleUpdateChange("status", updateForm.status === 1 ? 0 : 1)}
              label={updateForm.status === 1 ? "Active" : "Inactive"}
            />
          </div>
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
        title="Delete Package"
        message={
          <>
            Are you sure you want to delete{" "}
            <strong style={{ color: "red" }}>{selectedPackage?.name}</strong>?
          </>
        }
        confirmText="Delete"
        cancelText="Cancel"
        confirmColor="danger"
      />
    </CContainer>
  );
};

export default PackagesList;