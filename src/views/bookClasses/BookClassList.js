// src/pages/bookings/BookingList.jsx  (adjust path if needed)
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
import { useCallback, useEffect, useMemo, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useToast } from "../../utils/ToastContext";

import {
  deleteBookingApi,
  getBookingListApi,
  updateBookingApi
} from "../../api/bookingApi";
import { getClassesListApi } from "../../api/classesApi";
import { getMemberListApi } from "../../api/memberApi";
import { getOrderListApi } from "../../api/orderApi";
import ConfirmationModal from "../../components/ConfirmationModal";
import Loading from "../../components/Loading";
import AddBooking from "./AddBookClassModel";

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

const BookingList = () => {
  const { showToast } = useToast();

  const [bookings, setBookings] = useState([]);
  const [members, setMembers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [orders, setOrders] = useState([]);

  // Live filters (user types here)
  const [filters, setFilters] = useState({
    booking_number: "",
    member: "",
    class: "",
    package: "",
    status: "",
    trainer: "",
    date: "",
    start_time: "",
    end_time: "",
    duration: ""
  });

  const debouncedFilters = useDebounce(filters, 400);

  // Applied filters (used for actual filtering)
  const [appliedFilters, setAppliedFilters] = useState(filters);

  useEffect(() => {
    setAppliedFilters(debouncedFilters);
    setCurrentPage(1);
  }, [debouncedFilters]);

  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  // Modals
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  const [selectedBooking, setSelectedBooking] = useState(null);
  const [updateForm, setUpdateForm] = useState({});
  const [isUpdateDisabled, setIsUpdateDisabled] = useState(true);

  const itemsPerPage = 25;

  // Fetch bookings
  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getBookingListApi();
      setBookings(res || []);
    } catch (err) {
      console.error(err);
      showToast("Failed to fetch bookings", "danger");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  // Fetch dropdown data
  const fetchDropdownData = useCallback(async () => {
    try {
      const [memberRes, classRes, orderRes] = await Promise.all([
        getMemberListApi(),
        getClassesListApi(),
        getOrderListApi(),
      ]);
      setMembers(memberRes.data || []);
      setClasses(classRes || []);
      setOrders(orderRes.data || []);
    } catch (err) {
      console.error(err);
      showToast("Failed to fetch dropdown data", "danger");
    }
  }, [showToast]);

  useEffect(() => {
    fetchBookings();
    fetchDropdownData();
  }, [fetchBookings, fetchDropdownData]);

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
    const empty = {
      booking_number: "",
      member: "",
      class: "",
      package: "",
      status: "",
      trainer: "",
      date: "",
      start_time: "",
      end_time: "",
      duration: ""
    };
    setFilters(empty);
    // debounced → list updates automatically
  };

  // Filtering + Sorting
  const filteredData = useMemo(() => {
    let data = [...bookings];

    data = data.filter((b) => {
      const memberName = members.find((m) => m.id === b.member_id)?.user?.name || "";
      const className = b.class?.name || "";
      const packageName = orders.find((o) => o.id === b.order_id)?.package || "";
      const trainerName = b.class?.trainer?.user?.name || "";

      return (
        (!appliedFilters.booking_number || String(b.booking_number || "").includes(appliedFilters.booking_number.trim())) &&
        (!appliedFilters.member || memberName.toLowerCase().includes(appliedFilters.member.toLowerCase().trim())) &&
        (!appliedFilters.class || className.toLowerCase().includes(appliedFilters.class.toLowerCase().trim())) &&
        (!appliedFilters.package || packageName.toLowerCase().includes(appliedFilters.package.toLowerCase().trim())) &&
        (!appliedFilters.status || b.status === appliedFilters.status) &&
        (!appliedFilters.trainer || trainerName.toLowerCase().includes(appliedFilters.trainer.toLowerCase().trim())) &&
        (!appliedFilters.date || (b.class?.date || "").includes(appliedFilters.date)) &&
        (!appliedFilters.start_time || (b.class?.start_time || "").includes(appliedFilters.start_time)) &&
        (!appliedFilters.end_time || (b.class?.end_time || "").includes(appliedFilters.end_time)) &&
        (!appliedFilters.duration || String(b.class?.duration || "").includes(appliedFilters.duration.trim()))
      );
    });

    // Sorting
    if (sortConfig.key && sortConfig.direction) {
      data.sort((a, b) => {
        let valA, valB;
        switch (sortConfig.key) {
          case "member":
            valA = members.find((m) => m.id === a.member_id)?.user?.name || "";
            valB = members.find((m) => m.id === b.member_id)?.user?.name || "";
            break;
          case "package":
            valA = orders.find((o) => o.id === a.order_id)?.package || "";
            valB = orders.find((o) => o.id === b.order_id)?.package || "";
            break;
          case "class":
            valA = a.class?.name || "";
            valB = b.class?.name || "";
            break;
          case "trainer":
            valA = a.class?.trainer?.user?.name || "";
            valB = b.class?.trainer?.user?.name || "";
            break;
          case "date":
            valA = a.class?.date || "";
            valB = b.class?.date || "";
            break;
          case "start_time":
            valA = a.class?.start_time || "";
            valB = b.class?.start_time || "";
            break;
          case "end_time":
            valA = a.class?.end_time || "";
            valB = b.class?.end_time || "";
            break;
          case "duration":
            valA = Number(a.class?.duration || 0);
            valB = Number(b.class?.duration || 0);
            return sortConfig.direction === "asc" ? valA - valB : valB - valA;
          default:
            valA = a[sortConfig.key] || "";
            valB = b[sortConfig.key] || "";
        }

        if (typeof valA === "string") valA = valA.toLowerCase();
        if (typeof valB === "string") valB = valB.toLowerCase();

        if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
        if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return data;
  }, [bookings, members, orders, appliedFilters, sortConfig]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Page adjustment after delete
  const handleDelete = async () => {
    try {
      await deleteBookingApi(selectedBooking.id);
      setBookings((prev) => {
        const updated = prev.filter((b) => b.id !== selectedBooking.id);
        const newTotalPages = Math.ceil(updated.length / itemsPerPage);
        if (currentPage > newTotalPages) {
          setCurrentPage(newTotalPages || 1);
        }
        return updated;
      });
      showToast("Booking deleted successfully", "success");
      setDeleteModalVisible(false);
    } catch (err) {
      console.error(err);
      showToast("Failed to delete booking", "danger");
    }
  };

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

  const handleOpenUpdateModal = (booking) => {
    setSelectedBooking(booking);
    setUpdateForm({
      class_id: booking.class_id || "",
      member_id: booking.member_id || "",
      order_id: booking.order_id || "",
      status: booking.status || "",
    });
    setIsUpdateDisabled(true);
    setUpdateModalVisible(true);
  };

  const handleUpdateChange = (e) => {
    const { name, value } = e.target;
    setUpdateForm((prev) => {
      const newForm = { ...prev, [name]: value };

      const isSame =
        String(newForm.class_id) === String(selectedBooking?.class_id) &&
        String(newForm.member_id) === String(selectedBooking?.member_id) &&
        String(newForm.order_id) === String(selectedBooking?.order_id) &&
        newForm.status === selectedBooking?.status;

      setIsUpdateDisabled(isSame);
      return newForm;
    });
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateBookingApi(selectedBooking.id, updateForm);
      showToast("Booking updated successfully", "success");

      setBookings((prev) =>
        prev.map((b) =>
          b.id === selectedBooking.id ? { ...b, ...updateForm } : b
        )
      );
      setUpdateModalVisible(false);
    } catch (err) {
      console.error(err);
      showToast("Failed to update booking", "danger");
    }
  };

  const handleOpenDeleteModal = (booking) => {
    setSelectedBooking(booking);
    setDeleteModalVisible(true);
  };

  return (
    <CContainer className="mt-4">
      {/* Filters – LIVE */}
      <CCard className="mb-4 shadow-sm">
        <CCardBody>
          <CRow className="mb-3 g-3">
            <CCol md={3}>
              <CFormInput
                label="Booking Number"
                placeholder="Search Booking Number..."
                name="booking_number"
                value={filters.booking_number}
                onChange={(e) => setFilters((prev) => ({ ...prev, booking_number: e.target.value }))}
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
                label="Class"
                placeholder="Search Class..."
                name="class"
                value={filters.class}
                onChange={(e) => setFilters((prev) => ({ ...prev, class: e.target.value }))}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Trainer"
                placeholder="Search Trainer..."
                name="trainer"
                value={filters.trainer}
                onChange={(e) => setFilters((prev) => ({ ...prev, trainer: e.target.value }))}
              />
            </CCol>
          </CRow>

          <CRow className="mb-3 g-3">
            <CCol md={3}>
              <CFormInput
                label="Package"
                placeholder="Search Package..."
                name="package"
                value={filters.package}
                onChange={(e) => setFilters((prev) => ({ ...prev, package: e.target.value }))}
              />
            </CCol>
            <CCol md={3}>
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
            <CCol md={3}>
              <CFormInput
                type="date"
                label="Date"
                name="date"
                value={filters.date}
                onChange={(e) => setFilters((prev) => ({ ...prev, date: e.target.value }))}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Duration (mins)"
                placeholder="Search Duration..."
                name="duration"
                value={filters.duration}
                onChange={(e) => setFilters((prev) => ({ ...prev, duration: e.target.value }))}
              />
            </CCol>
          </CRow>

          <CRow className="mb-3 g-3">
            <CCol md={3}>
              <CFormInput
                type="time"
                label="Start Time"
                name="start_time"
                value={filters.start_time}
                onChange={(e) => setFilters((prev) => ({ ...prev, start_time: e.target.value }))}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                type="time"
                label="End Time"
                name="end_time"
                value={filters.end_time}
                onChange={(e) => setFilters((prev) => ({ ...prev, end_time: e.target.value }))}
              />
            </CCol>

            <CCol md={6} className="d-flex align-items-end gap-2">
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
                Add Booking
              </CButton>
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>

      {/* Table */}
      <CCard>
        <CCardBody>
          {loading ? (
            <Loading text="Fetching Bookings..." />
          ) : (
            <CTable hover responsive>
              <CTableHead>
                <CTableRow className="custom-table-header">
                  {[
                    "booking_number",
                    "class",
                    "date",
                    "start_time",
                    "end_time",
                    "duration (in minutes)",
                    "trainer",
                    "member",
                    "package",
                    "status"
                  ].map((key) => (
                    <CTableHeaderCell
                      key={key}
                      onClick={() => handleSort(key)}
                      style={{ cursor: "pointer", whiteSpace: "nowrap" }}
                    >
                      {key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, " ")}{" "}
                      <span className="ms-1">{getSortArrow(key)}</span>
                    </CTableHeaderCell>
                  ))}
                  <CTableHeaderCell style={{ whiteSpace: "nowrap" }}>Actions</CTableHeaderCell>
                </CTableRow>
              </CTableHead>

              <CTableBody>
                {paginatedData.length ? (
                  paginatedData.map((b) => {
                    const packageName = orders.find((o) => o.id === b.order_id)?.package || "-";
                    return (
                      <CTableRow key={b.id}>
                        <CTableDataCell>{b.booking_number}</CTableDataCell>
                        <CTableDataCell>{b.class?.name}</CTableDataCell>
                        <CTableDataCell>{b.class?.date}</CTableDataCell>
                        <CTableDataCell>{b.class?.start_time}</CTableDataCell>
                        <CTableDataCell>{b.class?.end_time}</CTableDataCell>
                        <CTableDataCell>{b.class?.duration}</CTableDataCell>
                        <CTableDataCell>{b.class?.trainer?.user?.name || "-"}</CTableDataCell>
                        <CTableDataCell>{b.member?.user?.name || "-"}</CTableDataCell>
                        <CTableDataCell>{packageName}</CTableDataCell>
                        <CTableDataCell>{b.status}</CTableDataCell>
                        <CTableDataCell>
                          <FaEdit
                            className="me-2 text-primary cursor-pointer"
                            onClick={() => handleOpenUpdateModal(b)}
                          />
                          <FaTrash
                            className="text-danger cursor-pointer"
                            onClick={() => handleOpenDeleteModal(b)}
                          />
                        </CTableDataCell>
                      </CTableRow>
                    );
                  })
                ) : (
                  <CTableRow>
                    <CTableDataCell colSpan={11} className="text-center py-4 text-muted">
                      No bookings found
                    </CTableDataCell>
                  </CTableRow>
                )}
              </CTableBody>
            </CTable>
          )}

          {totalPages > 1 && (
            <div className="d-flex justify-content-end mt-4">
              <CPagination aria-label="Page navigation">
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

      {/* Add Booking Modal */}
      <CModal visible={addModalVisible} onClose={() => setAddModalVisible(false)} size="lg">
        <CModalHeader closeButton>
          <CModalTitle>Add Booking</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <AddBooking
            members={members}
            classes={classes}
            orders={orders}
            onClose={() => setAddModalVisible(false)}
            onSuccess={fetchBookings}
          />
        </CModalBody>
      </CModal>

      {/* Update Booking Modal */}
      <CModal visible={updateModalVisible} onClose={() => setUpdateModalVisible(false)} size="lg">
        <CModalHeader closeButton>
          <CModalTitle>Update Booking</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CForm onSubmit={handleUpdateSubmit}>
            {/* Member */}
            <CInputGroup className="mb-3">
              <CInputGroupText>Member</CInputGroupText>
              <CFormSelect
                name="member_id"
                value={updateForm.member_id}
                onChange={handleUpdateChange}
                required
              >
                <option value="">Select Member</option>
                {members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.user?.name}
                  </option>
                ))}
              </CFormSelect>
            </CInputGroup>

            {/* Class */}
            <CInputGroup className="mb-3">
              <CInputGroupText>Class</CInputGroupText>
              <CFormSelect
                name="class_id"
                value={updateForm.class_id}
                onChange={handleUpdateChange}
                required
              >
                <option value="">Select Class</option>
                {classes
                  .filter((c) => {
                    const today = new Date().toISOString().split("T")[0];
                    const classDate = new Date(c.date).toISOString().split("T")[0];
                    return classDate >= today;
                  })
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {`${c.name} (${c.date})`}
                    </option>
                  ))}
              </CFormSelect>
            </CInputGroup>

            {/* Order */}
            <CInputGroup className="mb-3">
              <CInputGroupText>Order</CInputGroupText>
              <CFormSelect
                name="order_id"
                value={updateForm.order_id}
                onChange={handleUpdateChange}
              >
                <option value="">Select Order</option>
                {orders
                  .filter((o) => o.member_id === Number(updateForm.member_id))
                  .map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.package}
                    </option>
                  ))}
              </CFormSelect>
            </CInputGroup>

            {/* Status */}
            <CInputGroup className="mb-3">
              <CInputGroupText>Status</CInputGroupText>
              <CFormSelect
                name="status"
                value={updateForm.status}
                onChange={handleUpdateChange}
                required
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </CFormSelect>
            </CInputGroup>

            <div className="d-grid">
              <CButton color="primary" type="submit" disabled={isUpdateDisabled}>
                Update Booking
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
        title="Delete Booking"
        message={
          <p>
            Are you sure you want to delete booking{" "}
            <strong>{selectedBooking?.booking_number}</strong>?
          </p>
        }
        confirmText="Delete"
        cancelText="Cancel"
        confirmColor="danger"
      />
    </CContainer>
  );
};

export default BookingList;