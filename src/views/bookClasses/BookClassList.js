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

const BookingList = () => {
  const { showToast } = useToast();

  const [bookings, setBookings] = useState([]);
  const [members, setMembers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [orders, setOrders] = useState([]);

  // Filters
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
  const [appliedFilters, setAppliedFilters] = useState({ ...filters });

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

  // 🔹 Fetch bookings
  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getBookingListApi();
      console.log('resss', JSON.stringify(res))

      setBookings(res || []);
    } catch (err) {
      console.error(err);
      showToast("Failed to fetch bookings", "danger");
    } finally {
      setLoading(false);
    }
  }, [showToast])

  // 🔹 Fetch dropdown data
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
  }, [showToast])

  useEffect(() => {
    fetchBookings();
    fetchDropdownData();
  }, [fetchBookings, fetchDropdownData]);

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

  // 🔹 Filtering + Sorting
  const filteredData = useMemo(() => {
    let data = [...bookings];

    data = data.filter((b) => {
      const memberName = members.find((m) => m.id === b.member_id)?.user?.name || "";
      const className = b.class?.name || "";
      const packageName = orders.find((o) => o.id === b.order_id)?.package || "";
      const trainerName = b.class?.trainer?.user?.name || "";

      const matchMember = !appliedFilters.member || memberName.toLowerCase().includes(appliedFilters.member.toLowerCase());
      const matchBookingNo = !appliedFilters.booking_number || b.booking_number.includes(appliedFilters.booking_number);
      const matchClass = !appliedFilters.class || className.toLowerCase().includes(appliedFilters.class.toLowerCase());
      const matchPackage = !appliedFilters.package || packageName.toLowerCase().includes(appliedFilters.package.toLowerCase());
      const matchStatus = !appliedFilters.status || b.status === appliedFilters.status;
      const matchTrainer = !appliedFilters.trainer || trainerName.toLowerCase().includes(appliedFilters.trainer.toLowerCase());
      const matchDate = !appliedFilters.date || b.class?.date?.includes(appliedFilters.date);
      const matchStartTime = !appliedFilters.start_time || b.class?.start_time?.includes(appliedFilters.start_time);
      const matchEndTime = !appliedFilters.end_time || b.class?.end_time?.includes(appliedFilters.end_time);
      const matchDuration = !appliedFilters.duration || (b.class?.duration?.toString().includes(appliedFilters.duration));

      return matchMember && matchClass && matchPackage && matchStatus && matchBookingNo && matchTrainer && matchDate && matchStartTime && matchEndTime && matchDuration;
    });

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
            valA = a.class?.duration || 0;
            valB = b.class?.duration || 0;
            break;
          default:
            valA = a[sortConfig.key] || "";
            valB = b[sortConfig.key] || "";
        }

        if (sortConfig.key === "duration") {
          // Handle numeric comparison for duration
          return sortConfig.direction === "asc" ? valA - valB : valB - valA;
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

  // Smart pagination numbers (e.g., 1 ... 48 49 50 51 52 ... 120)
  const getPageNumbers = (current, total) => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = 1; i <= total; i++) {
      if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
        range.push(i);
      }
    }

    let l;
    for (let i of range) {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l !== 1) {
          rangeWithDots.push('...');
        }
      }
      rangeWithDots.push(i);
      l = i;
    }

    return rangeWithDots;
  };
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  console.log('paginatedData', JSON.stringify(paginatedData))
  const getSortArrow = (key) => {
    if (sortConfig.key !== key) return "↕";
    return sortConfig.direction === "asc" ? "↑" : sortConfig.direction === "desc" ? "↓" : "↕";
  };

  // 🔹 Handlers for Filters
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = () => {
    setAppliedFilters({ ...filters });
    setCurrentPage(1);
  };

  const handleReset = () => {
    const empty = {
      member: "",
      class: "",
      package: "",
      status: "",
      booking_number: "",
      trainer: "",
      date: "",
      start_time: "",
      end_time: "",
      duration: ""
    };
    setFilters(empty);
    setAppliedFilters(empty);
    setCurrentPage(1);
  };

  // 🔹 Open Update Modal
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
        newForm.class_id == selectedBooking.class_id &&
        newForm.member_id == selectedBooking.member_id &&
        newForm.order_id == selectedBooking.order_id &&
        newForm.status == selectedBooking.status;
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
        prev.map((b) => (b.id === selectedBooking.id ? { ...b, ...updateForm } : b))
      );
      setUpdateModalVisible(false);
    } catch (err) {
      console.error(err);
      showToast("Failed to update booking", "danger");
    }
  };

  // 🔹 Delete
  const handleOpenDeleteModal = (booking) => {
    setSelectedBooking(booking);
    setDeleteModalVisible(true);
  };

  const handleDelete = async () => {
    try {
      await deleteBookingApi(selectedBooking.id);
      setBookings((prev) => {
        const updated = prev.filter((b) => b.id !== selectedBooking.id);
        const newTotalPages = Math.ceil(updated.length / itemsPerPage);
        // 🔹 Adjust current page if it's now out of range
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

  return (
    <CContainer className="mt-4">
      {/* Filters */}
      <CCard className="mb-4 shadow-sm">
        <CCardBody>
          <CRow className="mb-3">
            <CCol md={3}>
              <CFormInput
                label="Booking Number"
                placeholder="Booking Number"
                name="booking_number"
                value={filters.booking_number}
                onChange={handleFilterChange}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Member"
                placeholder="Member"
                name="member"
                value={filters.member}
                onChange={handleFilterChange}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Class"
                placeholder="Class"
                name="class"
                value={filters.class}
                onChange={handleFilterChange}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Trainer"
                placeholder="Trainer"
                name="trainer"
                value={filters.trainer}
                onChange={handleFilterChange}
              />
            </CCol>
          </CRow>
          <CRow className="mb-3">
            <CCol md={3}>
              <CFormInput
                label="Package"
                placeholder="Package"
                name="package"
                value={filters.package}
                onChange={handleFilterChange}
              />
            </CCol>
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
            <CCol md={3}>
              <CFormInput
                type="date"
                label="Date"
                name="date"
                value={filters.date}
                onChange={handleFilterChange}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                label="Duration (mins)"
                placeholder="Duration"
                name="duration"
                value={filters.duration}
                onChange={handleFilterChange}
              />
            </CCol>
          </CRow>
          <CRow className="mb-3">
            <CCol md={3}>
              <CFormInput
                type="time"
                label="Start Time"
                name="start_time"
                value={filters.start_time}
                onChange={handleFilterChange}
              />
            </CCol>
            <CCol md={3}>
              <CFormInput
                type="time"
                label="End Time"
                name="end_time"
                value={filters.end_time}
                onChange={handleFilterChange}
              />
            </CCol>
          </CRow>
          <CRow>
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
            <Loading text='Fetcing Bookings...' />

          ) : (
            <CTable hover responsive>
              <CTableHead>
                <CTableRow className="custom-table-header">
                  {["booking_number", "class", "date", "start_time", "end_time", "duration (in minutes)", "trainer", "member", "package", "status"].map((key) => (
                    <CTableHeaderCell
                      key={key}
                      onClick={() => handleSort(key)}
                      style={{ cursor: "pointer", whiteSpace: "nowrap" }} // ✅ prevent wrapping
                    >
                      {key.charAt(0).toUpperCase() + key.slice(1)}{" "}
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
                        <CTableDataCell>{b.class?.trainer?.user?.name}</CTableDataCell>
                        <CTableDataCell>{b.member?.user?.name}</CTableDataCell>
                        <CTableDataCell>{packageName}</CTableDataCell>
                        <CTableDataCell>{b.status}</CTableDataCell>
                        <CTableDataCell>
                          <FaEdit className="me-2 text-primary" onClick={() => handleOpenUpdateModal(b)} />
                          <FaTrash className="text-danger" onClick={() => handleOpenDeleteModal(b)} />
                        </CTableDataCell>
                      </CTableRow>
                    );
                  })
                ) : (
                  <CTableRow>
                    <CTableDataCell colSpan={11} className="text-center">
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
                {/* First */}
                <CPaginationItem
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(1)}
                  style={{ cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
                >
                  First
                </CPaginationItem>

                {/* Previous */}
                <CPaginationItem
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  Previous
                </CPaginationItem>

                {/* Page Numbers */}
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

                {/* Next */}
                <CPaginationItem
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  Next
                </CPaginationItem>

                {/* Last */}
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
                    const today = new Date().toISOString().split('T')[0];
                    const classDate = new Date(c.date).toISOString().split('T')[0];
                    return classDate >= today;
                  })
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {`${c.name}(${c.date})`}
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
        message={<p>Are you sure you want to delete booking <strong>{selectedBooking?.booking_number}</strong>?</p>}
        confirmText="Delete"
        cancelText="Cancel"
        confirmColor="danger"
      />
    </CContainer>
  );
};

export default BookingList;