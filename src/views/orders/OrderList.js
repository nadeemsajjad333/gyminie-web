// src/pages/orders/OrderList.jsx
import { cilBasket } from "@coreui/icons";
import CIcon from "@coreui/icons-react";
import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CModal,
  CModalBody,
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
  CTableRow
} from "@coreui/react";
import { useEffect, useMemo, useState } from "react";
import { FaEdit, FaFilePdf, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { getMemberListApi } from "../../api/memberApi";
import { deleteOrderApi, getOrderListApi, updateOrderApi } from "../../api/orderApi";
import { getPackageListApi } from "../../api/packageApi";
import ConfirmationModal from "../../components/ConfirmationModal";
import Loading from "../../components/Loading";
import "../../scss/style.scss";
import { useToast } from "../../utils/ToastContext";
import AddOrder from "./AddOrderModel";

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

const OrderList = () => {
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [members, setMembers] = useState([]);
  const [packages, setPackages] = useState([]);
  const [orders, setOrders] = useState([]);
  console.log("Orders:", JSON.stringify(orders));
  const [filters, setFilters] = useState({
    id: "",
    member: "",
    package: "",
    status: "",
    price: "",
    payment_status: "",
    start_date: "",
    end_date: "",
  });

  const debouncedFilters = useDebounce(filters, 400);

  const [appliedFilters, setAppliedFilters] = useState(filters);

  useEffect(() => {
    setAppliedFilters(debouncedFilters);
    setCurrentPage(1);
  }, [debouncedFilters]);

  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 25;
  const [loading, setLoading] = useState(false);

  // Modals
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updateForm, setUpdateForm] = useState({});
  const [isUpdateDisabled, setIsUpdateDisabled] = useState(true);

  // Fetch orders
  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await getOrderListApi();
      setOrders(res.data || []);
    } catch (err) {
      console.error("Error fetching orders:", err);
      showToast("Failed to load orders", "danger");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Fetch members & packages for dropdowns
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [res1, res2] = await Promise.all([
          getMemberListApi(),
          getPackageListApi(),
        ]);

        setMembers(res1.data || []);

        // Only packages with type
        const packagesWithType = (res2.data || []).filter(
          (pkg) => pkg.type !== null && pkg.type !== undefined
        );
        setPackages(packagesWithType);
      } catch (err) {
        console.error("Error fetching dropdown data:", err);
        showToast("Failed to fetch members/packages", "danger");
      }
    };
    fetchData();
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
    const emptyFilters = {
      id: "",
      member: "",
      package: "",
      status: "",
      price: "",
      payment_status: "",
      start_date: "",
      end_date: "",
    };
    setFilters(emptyFilters);
    // debounced → list updates automatically
  };

  // Pagination helper with ellipsis
  const getPageNumbers = (currentPage, totalPages) => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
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

  // Filtering + Sorting
  const filteredData = useMemo(() => {
    let data = [...orders];

    data = data.filter((order) => {
      const matchId =
        !appliedFilters.id ||
        String(order.id || "").toLowerCase().includes(appliedFilters.id.toLowerCase().trim());

      const matchMember =
        !appliedFilters.member ||
        (order.member || "").toLowerCase().includes(appliedFilters.member.toLowerCase().trim());

      const matchPackage =
        !appliedFilters.package ||
        (order.package || "").toLowerCase().includes(appliedFilters.package.toLowerCase().trim());

      const matchPrice =
        !appliedFilters.price ||
        String(order.price || "").includes(appliedFilters.price.trim());

      const matchStatus =
        !appliedFilters.status ||
        (order.status || "").toLowerCase() === appliedFilters.status.toLowerCase().trim();

      const matchPaymentStatus =
        !appliedFilters.payment_status ||
        (order.payment_status || "").toLowerCase() === appliedFilters.payment_status.toLowerCase().trim();

      const matchStartDate =
        !appliedFilters.start_date ||
        (order.start_date || "").includes(appliedFilters.start_date);

      const matchEndDate =
        !appliedFilters.end_date ||
        (order.end_date || "").includes(appliedFilters.end_date);

      return (
        matchId &&
        matchMember &&
        matchPackage &&
        matchPrice &&
        matchStatus &&
        matchPaymentStatus &&
        matchStartDate &&
        matchEndDate
      );
    });

    // Sorting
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
  }, [orders, appliedFilters, sortConfig]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleOrderClick = (order) => {
    navigate(`/member/memberdetail/${order.user_id}`);
  };

  const handleOpenUpdateModal = (order) => {
    setSelectedOrder(order);
    setUpdateForm({
      member_id: order.member_id || "",
      package_id: order.package_id || "",
      start_date: order.start_date || "",
      status: order.status || "",
      payment_status: order.payment_status || "",
    });
    setIsUpdateDisabled(true);
    setUpdateModalVisible(true);
  };

  const handleUpdateChange = (e) => {
    const { name, value } = e.target;
    setUpdateForm((prev) => {
      const newForm = { ...prev, [name]: value };

      const isSame =
        String(newForm.member_id) === String(selectedOrder?.member_id) &&
        String(newForm.package_id) === String(selectedOrder?.package_id) &&
        newForm.start_date === selectedOrder?.start_date &&
        newForm.status === selectedOrder?.status &&
        newForm.payment_status === selectedOrder?.payment_status;

      setIsUpdateDisabled(isSame);
      return newForm;
    });
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      const resp = await updateOrderApi(selectedOrder.id, updateForm);
      showToast(resp.message || "Order updated", "success");
      setOrders((prev) =>
        prev.map((o) => (o.id === selectedOrder.id ? { ...o, ...updateForm } : o))
      );
      setUpdateModalVisible(false);
    } catch (err) {
      console.error("Error updating order:", err);
      showToast("Failed to update order", "danger");
    }
  };

  const handleOpenDeleteModal = (order) => {
    setSelectedOrder(order);
    setDeleteModalVisible(true);
  };

  const handleDelete = async () => {
    try {
      const resp = await deleteOrderApi(selectedOrder.id);
      showToast(resp.message || "Order deleted", "success");
      setOrders((prev) => prev.filter((o) => o.id !== selectedOrder.id));
      setDeleteModalVisible(false);
    } catch (err) {
      console.error("Error deleting order:", err);
      showToast("Failed to delete order", "danger");
    }
  };

  return (
    <CContainer className="mt-4">
      {/* Filters – LIVE */}
      <CCard className="mb-4 shadow-sm">
        <CCardBody>
          <CRow className="g-3 mb-3">
            <CCol md={2}>
              <CFormInput
                label="Order ID"
                placeholder="Search ID..."
                name="id"
                value={filters.id}
                onChange={(e) => setFilters((prev) => ({ ...prev, id: e.target.value }))}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Member"
                placeholder="Search Member..."
                name="member"
                value={filters.member}
                onChange={(e) => setFilters((prev) => ({ ...prev, member: e.target.value }))}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Package"
                placeholder="Search Package..."
                name="package"
                value={filters.package}
                onChange={(e) => setFilters((prev) => ({ ...prev, package: e.target.value }))}
              />
            </CCol>
            <CCol md={2}>
              <CFormInput
                label="Price"
                type="number"
                placeholder="Search price..."
                name="price"
                value={filters.price}
                onChange={(e) => setFilters((prev) => ({ ...prev, price: e.target.value }))}
              />
            </CCol>
            <CCol md={2}>
              <CFormSelect
                label="Status"
                name="status"
                value={filters.status}
                onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value }))}
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </CFormSelect>
            </CCol>
          </CRow>

          <CRow className="g-3 mb-3">
            <CCol md={2}>
              <CFormSelect
                label="Payment Status"
                name="payment_status"
                value={filters.payment_status}
                onChange={(e) => setFilters((prev) => ({ ...prev, payment_status: e.target.value }))}
              >
                <option value="">All Payment</option>
                <option value="paid">Paid</option>
                <option value="unpaid">Unpaid</option>
              </CFormSelect>
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Start Date"
                type="date"
                name="start_date"
                value={filters.start_date}
                onChange={(e) => setFilters((prev) => ({ ...prev, start_date: e.target.value }))}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="End Date"
                type="date"
                name="end_date"
                value={filters.end_date}
                onChange={(e) => setFilters((prev) => ({ ...prev, end_date: e.target.value }))}
              />
            </CCol>

            <CCol md={4} className="d-flex align-items-end gap-2">
              <CButton color="secondary" onClick={handleReset}>
                Reset
              </CButton>
              <CButton
                color="primary"
                variant="outline"
                className="ms-auto"
                onClick={() => setAddModalVisible(true)}
              >
                <CIcon icon={cilBasket} className="me-2" />
                Add Order
              </CButton>
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>

      {/* Table */}
      <CCard className="shadow-sm border-0">
        <CCardBody>
          {loading ? (
            <Loading text="Fetching Orders..." />
          ) : (
            <CTable hover responsive align="middle" className="mb-4 border rounded">
              <CTableHead>
                <CTableRow className="custom-table-header">
                  <CTableHeaderCell
                    style={{ cursor: "pointer", minWidth: "90px", whiteSpace: "nowrap" }}
                    onClick={() => handleSort("id")}
                  >
                    ID {getSortArrow("id")}
                  </CTableHeaderCell>

                  {["member", "package", "price", "status", "payment_status", "start_date", "end_date"].map((key) => (
                    <CTableHeaderCell
                      key={key}
                      style={{ cursor: "pointer", whiteSpace: "nowrap" }}
                      onClick={() => handleSort(key)}
                    >
                      {key.charAt(0).toUpperCase() + key.slice(1).replace("_", " ")}{" "}
                      {getSortArrow(key)}
                    </CTableHeaderCell>
                  ))}
                  <CTableHeaderCell>Invoice</CTableHeaderCell>
                  <CTableHeaderCell>Actions</CTableHeaderCell>
                </CTableRow>
              </CTableHead>

              <CTableBody>
                {paginatedData.length > 0 ? (
                  paginatedData.map((order) => (
                    <CTableRow key={order.id}>
                      <CTableDataCell
                        className="fw-bold text-primary cursor-pointer"
                        style={{ cursor: "pointer" }}
                        onClick={() => handleOrderClick(order)}
                        title={`View member details for order #${order.id}`}
                      >
                        #{order.id}
                      </CTableDataCell>
                      <CTableDataCell>{order.member}</CTableDataCell>
                      <CTableDataCell>{order.package}</CTableDataCell>
                      <CTableDataCell>{order.price}</CTableDataCell>
                      <CTableDataCell>{order.status}</CTableDataCell>
                      <CTableDataCell>{order.payment_status}</CTableDataCell>
                      <CTableDataCell>{order.start_date}</CTableDataCell>
                      <CTableDataCell>{order.end_date}</CTableDataCell>
                      <CTableDataCell>
                        {order.invoice ? (
                          <a
                            href={order.invoice}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <FaFilePdf style={{ color: "red", fontSize: "1.3rem" }} />
                          </a>
                        ) : (
                          "-"
                        )}
                      </CTableDataCell>
                      <CTableDataCell>
                        <FaEdit
                          className="action-icons edit me-2 text-primary cursor-pointer"
                          onClick={() => handleOpenUpdateModal(order)}
                        />
                        <FaTrash
                          className="action-icons delete text-danger cursor-pointer"
                          onClick={() => handleOpenDeleteModal(order)}
                        />
                      </CTableDataCell>
                    </CTableRow>
                  ))
                ) : (
                  <CTableRow>
                    <CTableDataCell colSpan={10} className="text-center text-muted py-4">
                      No orders found.
                    </CTableDataCell>
                  </CTableRow>
                )}
              </CTableBody>
            </CTable>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-end mt-4">
              <CPagination aria-label="Order pagination">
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
      <CModal visible={addModalVisible} onClose={() => setAddModalVisible(false)} size="lg">
        <CModalHeader closeButton>
          <CModalTitle>Add New Order</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <AddOrder
            members={members}
            packages={packages}
            onClose={() => setAddModalVisible(false)}
            onSuccess={() => fetchOrders()}
          />
        </CModalBody>
      </CModal>

      {/* Update Modal */}
      <CModal visible={updateModalVisible} onClose={() => setUpdateModalVisible(false)} size="lg">
        <CModalHeader>
          <CModalTitle>Update Order</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CForm onSubmit={handleUpdateSubmit}>
            <CInputGroup className="mb-3">
              <CInputGroupText>Member</CInputGroupText>
              <CFormSelect
                name="member_id"
                value={updateForm.member_id}
                onChange={handleUpdateChange}
                required
              >
                <option value="">Select Member</option>
                {members?.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.user?.name || m.name}
                  </option>
                ))}
              </CFormSelect>
            </CInputGroup>

            <CInputGroup className="mb-3">
              <CInputGroupText>Package</CInputGroupText>
              <CFormSelect
                name="package_id"
                value={updateForm.package_id}
                onChange={handleUpdateChange}
                required
              >
                <option value="">Select Package</option>
                {packages?.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </CFormSelect>
            </CInputGroup>

            <CInputGroup className="mb-3">
              <CInputGroupText>Start Date</CInputGroupText>
              <CFormInput
                type="date"
                name="start_date"
                value={updateForm.start_date}
                onChange={handleUpdateChange}
                required
              />
            </CInputGroup>

            <CInputGroup className="mb-3">
              <CInputGroupText>Status</CInputGroupText>
              <CFormSelect
                name="status"
                value={updateForm.status}
                onChange={handleUpdateChange}
                required
              >
                <option value="inactive">Inactive</option>
                <option value="active">Active</option>
              </CFormSelect>
            </CInputGroup>

            <CInputGroup className="mb-3">
              <CInputGroupText>Payment</CInputGroupText>
              <CFormSelect
                name="payment_status"
                value={updateForm.payment_status}
                onChange={handleUpdateChange}
                required
              >
                <option value="unpaid">Unpaid</option>
                <option value="paid">Paid</option>
              </CFormSelect>
            </CInputGroup>

            <div className="d-grid">
              <CButton color="primary" type="submit" disabled={isUpdateDisabled}>
                Update Order
              </CButton>
            </div>
          </CForm>
        </CModalBody>
      </CModal>

      {/* Delete Confirmation */}
      <ConfirmationModal
        visible={deleteModalVisible}
        onClose={() => setDeleteModalVisible(false)}
        onConfirm={handleDelete}
        title="Delete Order"
        message={
          <>
            Are you sure you want to delete order for{" "}
            <strong style={{ color: "red" }}>{selectedOrder?.member}</strong>?
          </>
        }
        confirmText="Delete"
        cancelText="Cancel"
        confirmColor="danger"
      />
    </CContainer>
  );
};

export default OrderList;