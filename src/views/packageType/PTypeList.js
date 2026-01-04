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
  deleteTypeApi,
  getTypeListApi,
  updateTypeApi,
} from "../../api/typeApi";
import ConfirmationModal from "../../components/ConfirmationModal";
import Loading from "../../components/Loading";
import "../../scss/style.scss";
import { useToast } from "../../utils/ToastContext";
import AddGroupModal from "./AddPTypeModal";

const PackageTypeList = () => {
  const { showToast } = useToast();

  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [currentPage, setCurrentPage] = useState(1);
  const [types, setTypes] = useState([]);
  const itemsPerPage = 25;

  // Modal states
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedType, setSelectedType] = useState(null);
  const [updateForm, setUpdateForm] = useState({});
  const [isUpdateDisabled, setIsUpdateDisabled] = useState(true);
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch Types
  useEffect(() => {
    const fetchTypes = async () => {
      setLoading(true);
      try {
        const res = await getTypeListApi();
        setTypes(res.data || res);
      } catch (err) {
        console.error("Error fetching types:", err);
        showToast("Failed to fetch package types");
      } finally {
        setLoading(false);
      }
    };
    fetchTypes();
  }, [showToast]);

  // 🔹 Sorting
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

  const filteredData = useMemo(() => {
    let data = [...types];
    data = data.filter(
      (type) =>
        type.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (type.status === 1 ? "active" : "inactive").includes(
          searchTerm.toLowerCase()
        )
    );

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
  }, [types, searchTerm, sortConfig]);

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

  // 🔥 Status Toggle Handler (1/0 instead of true/false)
  const handleStatusToggle = async (type) => {
    const newStatus = type.status === 1 ? 0 : 1;
    try {
      await updateTypeApi(type.id, { title: type.title, status: newStatus });
      setTypes((prev) =>
        prev.map((t) => (t.id === type.id ? { ...t, status: newStatus } : t))
      );
      showToast(
        `Package Type "${type.title}" is now ${newStatus === 1 ? "Active" : "Inactive"}`,
        "success"
      );
    } catch (err) {
      console.error("Error updating status:", err);
      showToast("Failed to update status");
    }
  };

  // 🔥 Update Modal
  const handleOpenUpdateModal = (type) => {
    setSelectedType(type);
    setUpdateForm({
      title: type.title || "",
      status: type.status, // keep as number
    });
    setIsUpdateDisabled(true);
    setUpdateModalVisible(true);
  };

  const handleUpdateChange = (field, value) => {
    const parsedValue = field === "status" ? parseInt(value, 10) : value;
    setUpdateForm((prev) => {
      const newForm = { ...prev, [field]: parsedValue };
      setIsUpdateDisabled(
        JSON.stringify(newForm) ===
          JSON.stringify({
            title: selectedType.title,
            status: selectedType.status,
          })
      );
      return newForm;
    });
  };

  const handleUpdateSubmit = async () => {
    try {
      await updateTypeApi(selectedType.id, updateForm);
      showToast("Package type updated successfully", "success");
      setTypes((prev) =>
        prev.map((t) =>
          t.id === selectedType.id ? { ...t, ...updateForm } : t
        )
      );
      setUpdateModalVisible(false);
    } catch (err) {
      console.error("Error updating package type:", err);
      showToast("Failed to update package type");
    }
  };

  const handleOpenDeleteModal = (type) => {
    setSelectedType(type);
    setDeleteModalVisible(true);
  };

  const handleDelete = async () => {
    try {
      await deleteTypeApi(selectedType.id);
      showToast("Package type deleted successfully", "success");
      setTypes((prev) => prev.filter((t) => t.id !== selectedType.id));
      setDeleteModalVisible(false);
    } catch (err) {
      console.error("Error deleting package type:", err);
      showToast("Failed to delete package type");
    }
  };

  return (
    <CContainer className="mt-4">
      {/* Search */}
      <CRow className="mb-4">
  <CCol md={6}>
    <div style={{ position: "relative" }}>
      <CFormInput
        placeholder="Search by title or status..."
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setCurrentPage(1);
        }}
      />

      {searchTerm.length > 0 && (
        <span
          onClick={() => {
            setSearchTerm("");
            setCurrentPage(1);
          }}
          style={{
            position: "absolute",
            right: "12px",
            top: "50%",
            transform: "translateY(-50%)",
            cursor: "pointer",
            fontSize: "16px",
            color: "#6c757d",
          }}
        >
          ✕
        </span>
      )}
    </div>
  </CCol>

  <CCol className="d-flex justify-content-end">
    <AddGroupModal refreshList={setTypes} />
  </CCol>
</CRow>


      {/* Table */}
      <CCard className="shadow-sm border-0">
        <CCardBody>
          {loading?(
            <Loading text='Fetcing Package Types...' />

          ):(
            <CTable
            hover
            responsive
            align="middle"
            className="mb-4 border rounded"
          >
            <CTableHead>
              <CTableRow className="custom-table-header">
                {["title", "status"].map((key) => (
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
                paginatedData.map((type) => (
                  <CTableRow key={type.id}>
                    <CTableDataCell>{type.title}</CTableDataCell>
                    <CTableDataCell>
                      <CFormSwitch
                        checked={type.status === 1}
                        onChange={() => handleStatusToggle(type)}
                        label={type.status === 1 ? "Active" : "Inactive"}
                      />
                    </CTableDataCell>
                    <CTableDataCell>
                      <FaEdit
                        className="action-icons edit me-2"
                        onClick={() => handleOpenUpdateModal(type)}
                      />
                      <FaTrash
                        className="action-icons delete"
                        onClick={() => handleOpenDeleteModal(type)}
                      />
                    </CTableDataCell>
                  </CTableRow>
                ))
              ) : (
                <CTableRow>
                  <CTableDataCell
                    colSpan={3}
                    className="text-center text-muted"
                  >
                    No package types found.
                  </CTableDataCell>
                </CTableRow>
              )}
            </CTableBody>
          </CTable>
          )}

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

      {/* Update Modal */}
      <CModal
        visible={updateModalVisible}
        onClose={() => setUpdateModalVisible(false)}
      >
        <CModalHeader>
          <CModalTitle>Update Package Type</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CFormInput
            className="mb-3"
            value={updateForm.title || ""}
            onChange={(e) => handleUpdateChange("title", e.target.value)}
            label="Title"
          />
          <CFormSelect
            className="mb-3"
            value={updateForm.status}
            onChange={(e) => handleUpdateChange("status", e.target.value)}
            label="Status"
          >
            <option value="1">Active</option>
            <option value="0">Inactive</option>
          </CFormSelect>
        </CModalBody>
        <CModalFooter>
          <CButton
            color="secondary"
            onClick={() => setUpdateModalVisible(false)}
          >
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

      {/* Delete Modal */}
      <ConfirmationModal
        visible={deleteModalVisible}
        onClose={() => setDeleteModalVisible(false)}
        onConfirm={handleDelete}
        title="Delete Package Type"
        message={
          <>
            Are you sure you want to delete{" "}
            <strong style={{ color: "red" }}>{selectedType?.title}</strong>?
          </>
        }
        confirmText="Delete"
        cancelText="Cancel"
        confirmColor="danger"
      />
    </CContainer>
  );
};

export default PackageTypeList;
