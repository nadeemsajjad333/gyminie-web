import {
  CBadge,
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CContainer,
  CFormCheck,
  CFormInput,
  CFormLabel,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CRow,
  CSpinner,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow
} from "@coreui/react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUserAllDetail } from "../../api/QrDetailApi";
import { freezeBookingApi, unfreezeBookingApi } from "../../api/freezeApi";
const MemberDetail = () => {
  const { id } = useParams();
  const userId = Number(id);

  const [userDetail, setUserDetail] = useState(null);
  console.log('user detail',JSON.stringify(userDetail))
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  // Pagination for classes
  const [currentPage, setCurrentPage] = useState(1);
  const classesPerPage = 8;

  // Modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isFreezeMode, setIsFreezeMode] = useState(true); // true = freeze, false = unfreeze
  const [useCustomPeriod, setUseCustomPeriod] = useState(false);
  const [freezeStartDate, setFreezeStartDate] = useState("");
  const [freezeEndDate, setFreezeEndDate] = useState("");

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        setLoading(true);
        const data = await getUserAllDetail({ user_id: userId });
        setUserDetail(data?.data);
      } catch (error) {
        console.error("Error fetching user details:", error);
      } finally {
        setLoading(false);
      }
    };

    if (!isNaN(userId)) {
      fetchUserDetails();
    }
  }, [userId]);

  const refreshData = async () => {
    try {
      const data = await getUserAllDetail({ user_id: userId });
      setUserDetail(data?.data);
    } catch (err) {
      console.error("Refresh failed", err);
    }
  };

  // Modal open handlers
  const openFreezeModal = (order) => {
    setSelectedOrder(order);
    setIsFreezeMode(true);
    setUseCustomPeriod(false);
    setFreezeStartDate("");
    setFreezeEndDate("");
    setModalVisible(true);
  };

  const openUnfreezeModal = (order) => {
    setSelectedOrder(order);
    setIsFreezeMode(false);
    setModalVisible(true);
  };

  const handleAction = async () => {
    if (!selectedOrder) return;

    setActionLoading(true);

    try {
      const payload = { order_id: selectedOrder.id };

      if (isFreezeMode) {
        if (useCustomPeriod) {
          if (!freezeStartDate || !freezeEndDate) {
            alert("Please select both start and end dates for custom period.");
            return;
          }

          const start = new Date(freezeStartDate);
          const end = new Date(freezeEndDate);
          const today = new Date();
          today.setHours(0, 0, 0, 0);

          if (start < today) {
            alert("Start date cannot be in the past.");
            return;
          }
          if (end <= start) {
            alert("End date must be after start date.");
            return;
          }

          payload.freeze_from = freezeStartDate;
          payload.freeze_to = freezeEndDate;
        }
        // If !useCustomPeriod → payload stays with only order_id → backend handles default freeze

        await freezeBookingApi(payload);

        const successMessage = useCustomPeriod
          ? `Package frozen from ${freezeStartDate} to ${freezeEndDate}`
          : "Package has been frozen successfully (default period applied)";

        alert(successMessage);
      } else {
        await unfreezeBookingApi(payload);
        alert("Package has been unfrozen successfully.");
      }

      setModalVisible(false);
      await refreshData();
    } catch (err) {
      console.error(err);
      const msg =
        err?.response?.data?.message ||
        err.message ||
        (isFreezeMode ? "Failed to freeze package." : "Failed to unfreeze package.");
      alert(`Error: ${msg}`);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <CContainer className="mt-4 text-center py-5">
        <CSpinner color="primary" />
        <div className="mt-2">Loading member details...</div>
      </CContainer>
    );
  }

  if (!userDetail) {
    return (
      <CContainer className="mt-4 text-center py-5 text-danger">
        Member not found
      </CContainer>
    );
  }

  const { user, member, orders = [], booked_classes = [] } = userDetail;

  // Class status helpers
  const getClassStatus = (booking) => {
    const { status, class: cls } = booking;
    if (status === "cancelled") return "cancelled";
    const classEnd = new Date(`${cls.date}T${cls.end_time}`);
    const now = new Date();
    if (classEnd < now) return "passed";
    return "active";
  };

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "active":
        return <CBadge color="success">Active</CBadge>;
      case "cancelled":
        return <CBadge color="danger">Cancelled</CBadge>;
      case "passed":
        return <CBadge color="secondary">Passed</CBadge>;
      case "freeze":
      case "frozen":
        return <CBadge color="warning">Frozen</CBadge>;
          case "pending":
        return <CBadge color="warning">Pending</CBadge>;
      default:
        return <CBadge color="warning">Unknown</CBadge>;
    }
  };

  // Pagination for classes
  const totalClasses = booked_classes.length;
  const totalPages = Math.ceil(totalClasses / classesPerPage);
  const startIndex = (currentPage - 1) * classesPerPage;
  const paginatedClasses = booked_classes.slice(startIndex, startIndex + classesPerPage);

  return (
    <CContainer fluid className="mt-4">
      <CRow>
        {/* Member Profile */}
        <CCol lg={4} md={5} className="mb-4">
          <CCard className="shadow-sm h-100">
            <CCardHeader className="bg-primary text-white">
              <h5 className="mb-0">Member Profile</h5>
            </CCardHeader>
            <CCardBody>
              <div className="d-flex flex-column gap-3">
                <div><strong>Name:</strong><div>{user?.name || "—"}</div></div>
                <div><strong>Email:</strong><div>{user?.email || "—"}</div></div>
                <div><strong>Phone:</strong><div>{user?.phone || "—"}</div></div>
                <div><strong>Gender:</strong><div>{member?.gender ? member.gender.charAt(0).toUpperCase() + member.gender.slice(1) : "—"}</div></div>
                <div><strong>Nationality:</strong><div>{member?.nationality || "—"}</div></div>
                <div><strong>Date of Birth:</strong><div>{member?.date_of_birth || "—"}</div></div>
              </div>
            </CCardBody>
          </CCard>
        </CCol>

        {/* Packages & Classes */}
        <CCol lg={8} md={7}>
          {/* Packages Section */}
          <CCard className="shadow-sm mb-4">
            <CCardHeader className="bg-info text-white">
              <h5 className="mb-0">Active Packages / Orders</h5>
            </CCardHeader>
            <CCardBody>
              {orders.length > 0 ? (
                <CTable hover responsive>
                  <CTableHead color="light">
                    <CTableRow>
                      <CTableHeaderCell>Package</CTableHeaderCell>
                      <CTableHeaderCell>Price</CTableHeaderCell>
                      <CTableHeaderCell>Start Date</CTableHeaderCell>
                      <CTableHeaderCell>End Date</CTableHeaderCell>
                      <CTableHeaderCell>Status</CTableHeaderCell>
                      <CTableHeaderCell>Booking #</CTableHeaderCell>
                      <CTableHeaderCell>Actions</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {orders.map((order) => {
                      const isFrozen = order.status?.toLowerCase() === "freeze" ||
                                       order.status?.toLowerCase() === "frozen";

                      return (
                        <CTableRow key={order.id}>
                          <CTableDataCell>{order.package_name}</CTableDataCell>
                          <CTableDataCell>{order.price} SAR</CTableDataCell>
                          <CTableDataCell>{order.start_date || "—"}</CTableDataCell>
                          <CTableDataCell>{order.end_date || "—"}</CTableDataCell>
                          <CTableDataCell>
                            {getStatusBadge(order.status)}
                          </CTableDataCell>
                          <CTableDataCell>{order.booking_number || "—"}</CTableDataCell>
                          <CTableDataCell>
                            {isFrozen ? (
                              <CButton
                                color="success"
                                size="sm"
                                onClick={() => openUnfreezeModal(order)}
                              >
                                Unfreeze
                              </CButton>
                            ) : (
                              <CButton
                                color="warning"
                                size="sm"
                                onClick={() => openFreezeModal(order)}
                              >
                                Freeze
                              </CButton>
                            )}
                          </CTableDataCell>
                        </CTableRow>
                      );
                    })}
                  </CTableBody>
                </CTable>
              ) : (
                <div className="text-center py-4 text-muted">No packages found</div>
              )}
            </CCardBody>
          </CCard>

          {/* 
            Classes section - add your existing code here if needed 
            (pagination, table for booked_classes, etc.)
          */}

        </CCol>
      </CRow>

      {/* Unified Modal - Freeze / Unfreeze */}
      <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
        <CModalHeader closeButton>
          <CModalTitle>
            {isFreezeMode ? "Freeze Package" : "Unfreeze Package"}
          </CModalTitle>
        </CModalHeader>

        <CModalBody>
          <p>
            Package: <strong>{selectedOrder?.package_name}</strong>
          </p>
          <p className="text-muted small mb-4">
            Booking #: {selectedOrder?.booking_number}
          </p>

          {isFreezeMode ? (
            <>
              <div className="mb-4">
                <CFormCheck
                  id="customPeriod"
                  label="Use custom freeze period"
                  checked={useCustomPeriod}
                  onChange={(e) => {
                    setUseCustomPeriod(e.target.checked);
                    if (!e.target.checked) {
                      setFreezeStartDate("");
                      setFreezeEndDate("");
                    }
                  }}
                />
                <small className="text-muted d-block mt-1">
                  {useCustomPeriod
                    ? "Enter specific start and end dates"
                    : "Freeze immediately (uses default period or indefinite freeze)"}
                </small>
              </div>

              {useCustomPeriod && (
                <>
                  <div className="mb-3">
                    <CFormLabel htmlFor="freezeStart">Freeze Start Date</CFormLabel>
                    <CFormInput
                      type="date"
                      id="freezeStart"
                      value={freezeStartDate}
                      onChange={(e) => setFreezeStartDate(e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                    />
                  </div>

                  <div className="mb-3">
                    <CFormLabel htmlFor="freezeEnd">Freeze End Date</CFormLabel>
                    <CFormInput
                      type="date"
                      id="freezeEnd"
                      value={freezeEndDate}
                      onChange={(e) => setFreezeEndDate(e.target.value)}
                      min={freezeStartDate || new Date().toISOString().split("T")[0]}
                    />
                  </div>

                  {freezeStartDate && freezeEndDate && (
                    <small className="text-info d-block mb-3">
                      Selected period: {freezeStartDate} → {freezeEndDate}
                    </small>
                  )}
                </>
              )}
            </>
          ) : (
            <p className="text-muted mb-0">
              This action will immediately reactivate the package.
            </p>
          )}
        </CModalBody>

        <CModalFooter>
          <CButton
            color="secondary"
            onClick={() => setModalVisible(false)}
            disabled={actionLoading}
          >
            Cancel
          </CButton>

          <CButton
            color={isFreezeMode ? "warning" : "success"}
            onClick={handleAction}
            disabled={actionLoading}
          >
            {actionLoading ? (
              <>
                <CSpinner size="sm" className="me-2" />
                Processing...
              </>
            ) : isFreezeMode ? (
              "Freeze Package"
            ) : (
              "Unfreeze Package"
            )}
          </CButton>
        </CModalFooter>
      </CModal>
    </CContainer>
  );
};

export default MemberDetail;