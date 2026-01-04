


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
import { getMemberListApi } from "../../api/memberApi";
import { deleteOrderApi, getOrderListApi, updateOrderApi } from "../../api/orderApi";
import { getPackageListApi } from "../../api/packageApi";
import ConfirmationModal from "../../components/ConfirmationModal";
import Loading from "../../components/Loading";
import "../../scss/style.scss";
import { useToast } from "../../utils/ToastContext";
import AddOrder from "./AddOrderModel";

const OrderList = () => {
  const { showToast } = useToast();

  const [members, setMembers] = useState([]);
  const [packages, setPackages] = useState([]);
  const [orders, setOrders] = useState([]);

  const [filters, setFilters] = useState({
    member: "",
    package: "",
    status: "",
    price: "",
    payment_status: "",
    start_date: "",
    end_date: "",
  });
  // Add new state for applied filters
  const [appliedFilters, setAppliedFilters] = useState({
    member: "",
    package: "",
    status: "",
    price: "",
    payment_status: "",
    start_date: "",
    end_date: "",
  });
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
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Fetch members & packages
  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const res1 = await getMemberListApi();
  //       const res2 = await getPackageListApi();
  //       setMembers(res1.data);
  //       setPackages(res2.data);
  //     } catch (err) {
  //       console.error(err);
  //       showToast("Failed to fetch dropdown data");
  //     }
  //   };
  //   fetchData();
  // }, [showToast]);

  // Modify the useEffect to filter packages that have a type
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res1 = await getMemberListApi();
        const res2 = await getPackageListApi();

        setMembers(res1.data);

        // Filter packages that have a type (type is not null/undefined)
        const packagesWithType = res2.data.filter(pkg => pkg.type !== null && pkg.type !== undefined);
        setPackages(packagesWithType);

      } catch (err) {
        console.error(err);
        showToast("Failed to fetch dropdown data");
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
    return sortConfig.direction === "asc"
      ? "↑"
      : sortConfig.direction === "desc"
        ? "↓"
        : "↕";
  };

  // Update handleSearch to apply filters only when Search is clicked
  const handleSearch = () => {
    setAppliedFilters({ ...filters });
    setCurrentPage(1);
  };

  // Smart Pagination with ellipsis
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
      if (prev) {
        if (i - prev === 2) {
          rangeWithDots.push(prev + 1);
        } else if (i - prev !== 1) {
          rangeWithDots.push('...');
        }
      }
      rangeWithDots.push(i);
      prev = i;
    }

    return rangeWithDots;
  };

  // Reset clears both filters and appliedFilters
  const handleReset = () => {
    const emptyFilters = {
      member: "",
      package: "",
      status: "",
      price: "",
      payment_status: "",
      start_date: "",
      end_date: "",
    };
    setFilters(emptyFilters);
    setAppliedFilters(emptyFilters);
    setCurrentPage(1);
  };

  // Use appliedFilters instead of filters for filtering
  const filteredData = useMemo(() => {
    let data = [...orders];

    data = data.filter((order) => {
      const matchMember =
        !appliedFilters.member ||
        order.member?.toLowerCase().includes(appliedFilters.member.toLowerCase());

      const matchPackage =
        !appliedFilters.package ||
        order.package?.toLowerCase().includes(appliedFilters.package.toLowerCase());

      const matchPrice =
        !appliedFilters.price ||
        order.price?.includes(appliedFilters.price);

      const matchStatus =
        !appliedFilters.status ||
        order.status?.toLowerCase() === appliedFilters.status.toLowerCase();

      const matchPaymentStatus =
        !appliedFilters.payment_status ||
        order.payment_status?.toLowerCase() === appliedFilters.payment_status.toLowerCase();

      const matchStartDate =
        !appliedFilters.start_date ||
        order.start_date?.includes(appliedFilters.start_date);

      const matchEndDate =
        !appliedFilters.end_date ||
        order.end_date?.includes(appliedFilters.end_date);

      return (
        matchMember &&
        matchPackage &&
        matchStatus &&
        matchPaymentStatus &&
        matchStartDate &&
        matchEndDate &&
        matchPrice
      );
    });

    // Sorting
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
  }, [orders, appliedFilters, sortConfig]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // Update Modal Handlers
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
        newForm.member_id == selectedOrder.member_id &&
        newForm.package_id == selectedOrder.package_id &&
        newForm.start_date == selectedOrder.start_date &&
        newForm.status == selectedOrder.status &&
        newForm.payment_status == selectedOrder.payment_status;
      setIsUpdateDisabled(isSame);
      return newForm;
    });
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      const resp = await updateOrderApi(selectedOrder.id, updateForm);
      showToast(resp.message, "success");
      setOrders((prev) =>
        prev.map((o) =>
          o.id === selectedOrder.id ? { ...o, ...updateForm } : o
        )
      );
      setUpdateModalVisible(false);
    } catch (err) {
      console.error("Error updating order:", err);
      showToast("Failed to update order");
    }
  };

  const handleOpenDeleteModal = (order) => {
    setSelectedOrder(order);
    setDeleteModalVisible(true);
  };

  const handleDelete = async () => {
    try {
      const resp = await deleteOrderApi(selectedOrder.id);
      showToast(resp.message, "success");
      setOrders((prev) => prev.filter((o) => o.id !== selectedOrder.id));
      setDeleteModalVisible(false);
    } catch (err) {
      console.error("Error deleting order:", err);
    }
  };

  return (
    <CContainer className="mt-4">
      {/* Filters */}
      <CCard className="mb-4 shadow-sm">
        <CCardBody>
          <CForm>
            <CRow className="mb-3">
              {/* Member filter */}
              <CCol md={3}>
                <CFormInput
                  label="Member"
                  placeholder="Search Member"
                  name="member"
                  value={filters.member}
                  onChange={handleFilterChange}
                />
              </CCol>

              {/* Package filter */}
              <CCol md={3}>
                <CFormInput
                  label="Package"
                  placeholder="Search Package"
                  name="package"
                  value={filters.package}
                  onChange={handleFilterChange}
                />
              </CCol>

              {/* Price filter */}
              <CCol md={3}>
                <CFormInput
                  label="Price"
                  type="number"
                  placeholder="Search price"
                  name="price"
                  value={filters.price}
                  onChange={handleFilterChange}
                />
              </CCol>
              {/* Status dropdown */}
              <CCol md={3}>
                <CFormSelect
                  label="Status"
                  name="status"
                  value={filters.status}
                  onChange={handleFilterChange}
                >
                  <option value="">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </CFormSelect>
              </CCol>
            </CRow>
            <CRow className="mb-3">
              {/* Payment Status dropdown */}
              <CCol md={3}>
                <CFormSelect
                  label="Payment Status"
                  name="payment_status"
                  value={filters.payment_status}
                  onChange={handleFilterChange}
                >
                  <option value="">All Payment Status</option>
                  <option value="paid">Paid</option>
                  <option value="unpaid">Unpaid</option>
                </CFormSelect>
              </CCol>

              {/* Start Date */}
              <CCol md={3}>
                <CFormInput
                  label="Start Date"
                  type="date"
                  name="start_date"
                  value={filters.start_date}
                  onChange={handleFilterChange}
                />
              </CCol>

              {/* End Date */}
              <CCol md={3}>
                <CFormInput
                  label="End Date"
                  type="date"
                  name="end_date"
                  value={filters.end_date}
                  onChange={handleFilterChange}
                />
              </CCol>
            </CRow>

            <CRow className="mb-3">
              <CCol>
                <CButton color="primary" className="me-2" onClick={handleSearch}>
                  Search
                </CButton>
                <CButton color="secondary" className="me-2" onClick={handleReset}>
                  Reset
                </CButton>
              </CCol>
              <CCol className="d-flex justify-content-end">
                <CButton color="primary" variant="outline" onClick={() => setAddModalVisible(true)}>
                  <CIcon icon={cilBasket} className="me-2" />
                  Add Order
                </CButton>
              </CCol>
            </CRow>
          </CForm>
        </CCardBody>
      </CCard>

      {/* Table */}
      <CCard className="shadow-sm border-0">
        <CCardBody>
          {loading ? (
            <Loading text='Fetcing Orders...' />

          ) : (
            <CTable hover responsive align="middle" className="mb-4 border rounded">
              <CTableHead>
                <CTableRow className="custom-table-header">
                  {["member", "package", "price", "status", "payment_status", "start_date", "end_date"].map((key) => (
                    <CTableHeaderCell
                      key={key}
                      style={{ cursor: "pointer" }}
                      onClick={() => handleSort(key)}
                    >
                      {key.charAt(0).toUpperCase() + key.slice(1)} {getSortArrow(key)}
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
                      <CTableDataCell>{order.member}</CTableDataCell>
                      <CTableDataCell>{order.package}</CTableDataCell>
                      <CTableDataCell>{order.price}</CTableDataCell>
                      <CTableDataCell>{order.status}</CTableDataCell>
                      <CTableDataCell>{order.payment_status}</CTableDataCell>
                      <CTableDataCell>{order.start_date}</CTableDataCell>
                      <CTableDataCell>{order.end_date}</CTableDataCell>
                      <CTableDataCell>
                        <a href={order.invoice} target="_blank" rel="noopener noreferrer">
                          <FaFilePdf style={{ color: "red", cursor: "pointer" }} />
                        </a>
                      </CTableDataCell>
                      <CTableDataCell>
                        <FaEdit
                          className="action-icons edit me-2"
                          onClick={() => handleOpenUpdateModal(order)}
                        />
                        <FaTrash
                          className="action-icons delete"
                          onClick={() => handleOpenDeleteModal(order)}
                        />
                      </CTableDataCell>
                    </CTableRow>
                  ))
                ) : (
                  <CTableRow>
                    <CTableDataCell colSpan={10} className="text-center text-muted">
                      No orders found.
                    </CTableDataCell>
                  </CTableRow>
                )}
              </CTableBody>
            </CTable>
          )}

          {/* Pagination */}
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
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  Previous
                </CPaginationItem>

                {getPageNumbers(currentPage, totalPages).map((page, index) =>
                  page === '...' ? (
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
                  onClick={() => setCurrentPage(currentPage + 1)}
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
                    {m.user.name}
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

      {/* Delete Modal */}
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
