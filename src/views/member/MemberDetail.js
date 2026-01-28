import {
  CBadge,
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CContainer,
  CFormInput,
  CFormLabel,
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
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUserAllDetail } from "../../api/QrDetailApi";

const MemberDetail = () => {
  const { id } = useParams();
  const userId = Number(id);

  const [userDetail, setUserDetail] = useState(null);
  console.log('userDetail',JSON.stringify(userDetail))
  const [loading, setLoading] = useState(true);

  // Pagination for classes
  const [currentPage, setCurrentPage] = useState(1);
  const classesPerPage = 8;

  // Freeze modal state
  const [freezeModalVisible, setFreezeModalVisible] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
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

  if (loading) {
    return (
      <CContainer className="mt-4">
        <div className="text-center py-5">Loading member details...</div>
      </CContainer>
    );
  }

  if (!userDetail) {
    return (
      <CContainer className="mt-4">
        <div className="text-center py-5 text-danger">Member not found</div>
      </CContainer>
    );
  }

  const { user, member, orders = [], booked_classes = [] } = userDetail;

  // Class status logic
  const getClassStatus = (booking) => {
    const { status, class: cls } = booking;
    if (status === "cancelled") return "cancelled";

    const classEnd = new Date(`${cls.date}T${cls.end_time}`);
    const now = new Date();

    if (classEnd < now) return "passed";

    return "active";
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "active":
        return <CBadge color="success">Active</CBadge>;
      case "cancelled":
        return <CBadge color="danger">Cancelled</CBadge>;
      case "passed":
        return <CBadge color="secondary">Passed</CBadge>;
      default:
        return <CBadge color="warning">Unknown</CBadge>;
    }
  };

  // Freeze modal handlers
  const handleOpenFreezeModal = (order) => {
    setSelectedOrder(order);
    setFreezeStartDate("");
    setFreezeEndDate("");
    setFreezeModalVisible(true);
  };

  const handleFreezeSubmit = () => {
    if (!freezeStartDate || !freezeEndDate) {
      alert("Please select both start and end dates");
      return;
    }

    // Here you would normally call your API to freeze the package
    console.log("Freezing package:", {
      orderId: selectedOrder.id,
      package: selectedOrder.package_name,
      freezeStart: freezeStartDate,
      freezeEnd: freezeEndDate,
    });

    // Example: show success message / refresh data
    alert(`Package "${selectedOrder.package_name}" frozen from ${freezeStartDate} to ${freezeEndDate}`);

    setFreezeModalVisible(false);
    // Optionally: refresh userDetail after API call
  };

  // Pagination for classes
  const totalClasses = booked_classes.length;
  const totalPages = Math.ceil(totalClasses / classesPerPage);
  const startIndex = (currentPage - 1) * classesPerPage;
  const paginatedClasses = booked_classes.slice(startIndex, startIndex + classesPerPage);

  return (
    <CContainer fluid className="mt-4">
      <CRow>
        {/* LEFT - Member Info (without height, weight, address) */}
        <CCol lg={4} md={5} className="mb-4">
          <CCard className="shadow-sm h-100">
            <CCardHeader className="bg-primary text-white">
              <h5 className="mb-0">Member Profile</h5>
            </CCardHeader>
            <CCardBody>
              <div className="d-flex flex-column gap-3">
                <div>
                  <strong>Name:</strong>
                  <div>{user?.name || "—"}</div>
                </div>
                <div>
                  <strong>Email:</strong>
                  <div>{user?.email || "—"}</div>
                </div>
                <div>
                  <strong>Phone:</strong>
                  <div>{user?.phone || "—"}</div>
                </div>
                <div>
                  <strong>Gender:</strong>
                  <div>{member?.gender ? member.gender.charAt(0).toUpperCase() + member.gender.slice(1) : "—"}</div>
                </div>
                <div>
                  <strong>Nationality:</strong>
                  <div>{member?.nationality || "—"}</div>
                </div>
                <div>
                  <strong>Date of Birth:</strong>
                  <div>{member?.date_of_birth || "—"}</div>
                </div>
              </div>
            </CCardBody>
          </CCard>
        </CCol>

        {/* RIGHT - Packages & Classes */}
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
                    {orders.map((order) => (
                      <CTableRow key={order.id}>
                        <CTableDataCell>{order.package_name}</CTableDataCell>
                        <CTableDataCell>{order.price} SAR</CTableDataCell>
                        <CTableDataCell>{order.start_date}</CTableDataCell>
                        <CTableDataCell>{order.end_date}</CTableDataCell>
                        <CTableDataCell>
                          <CBadge color={order.status === "active" ? "success" : "danger"}>
                            {order.status.toUpperCase()}
                          </CBadge>
                        </CTableDataCell>
                        <CTableDataCell>{order.booking_number}</CTableDataCell>
                        <CTableDataCell>
                          <CButton
                            color="warning"
                            size="sm"
                            onClick={() => handleOpenFreezeModal(order)}
                          >
                            Freeze
                          </CButton>
                        </CTableDataCell>
                      </CTableRow>
                    ))}
                  </CTableBody>
                </CTable>
              ) : (
                <div className="text-center py-4 text-muted">No packages found</div>
              )}
            </CCardBody>
          </CCard>

          {/* Classes Section */}
          <CCard className="shadow-sm">
            <CCardHeader className="bg-warning text-dark">
              <h5 className="mb-0">Booked Classes</h5>
            </CCardHeader>
            <CCardBody>
              {paginatedClasses.length > 0 ? (
                <>
                  <CTable hover responsive className="mb-4">
                    <CTableHead color="light">
                      <CTableRow>
                        <CTableHeaderCell>Class Name</CTableHeaderCell>
                        <CTableHeaderCell>Date</CTableHeaderCell>
                        <CTableHeaderCell>Time</CTableHeaderCell>
                        <CTableHeaderCell>Duration</CTableHeaderCell>
                        <CTableHeaderCell>Status</CTableHeaderCell>
                        <CTableHeaderCell>Booking #</CTableHeaderCell>
                      </CTableRow>
                    </CTableHead>
                    <CTableBody>
                      {paginatedClasses.map((booking) => {
                        const cls = booking.class;
                        const status = getClassStatus(booking);

                        return (
                          <CTableRow key={booking.id}>
                            <CTableDataCell>{cls.name}</CTableDataCell>
                            <CTableDataCell>{cls.date}</CTableDataCell>
                            <CTableDataCell>
                              {cls.start_time} – {cls.end_time}
                            </CTableDataCell>
                            <CTableDataCell>{cls.duration} min</CTableDataCell>
                            <CTableDataCell>{getStatusBadge(status)}</CTableDataCell>
                            <CTableDataCell>{booking.booking_number}</CTableDataCell>
                          </CTableRow>
                        );
                      })}
                    </CTableBody>
                  </CTable>

                  {totalPages > 1 && (
                    <div className="d-flex justify-content-center mt-4">
                      <CPagination>
                        <CPaginationItem
                          disabled={currentPage === 1}
                          onClick={() => setCurrentPage(1)}
                        >
                          «
                        </CPaginationItem>
                        <CPaginationItem
                          disabled={currentPage === 1}
                          onClick={() => setCurrentPage((p) => p - 1)}
                        >
                          Prev
                        </CPaginationItem>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                          <CPaginationItem
                            key={page}
                            active={page === currentPage}
                            onClick={() => setCurrentPage(page)}
                          >
                            {page}
                          </CPaginationItem>
                        ))}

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
                          »
                        </CPaginationItem>
                      </CPagination>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-4 text-muted">No classes booked yet</div>
              )}
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* Freeze Package Modal */}
      <CModal visible={freezeModalVisible} onClose={() => setFreezeModalVisible(false)}>
        <CModalHeader>
          <CModalTitle>Freeze Package</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <p>
            Freezing package: <strong>{selectedOrder?.package_name}</strong>
          </p>
          <p className="text-muted small">Booking #: {selectedOrder?.booking_number}</p>

          <div className="mb-3">
            <CFormLabel htmlFor="freezeStart">Freeze Start Date</CFormLabel>
            <CFormInput
              type="date"
              id="freezeStart"
              value={freezeStartDate}
              onChange={(e) => setFreezeStartDate(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <CFormLabel htmlFor="freezeEnd">Freeze End Date</CFormLabel>
            <CFormInput
              type="date"
              id="freezeEnd"
              value={freezeEndDate}
              onChange={(e) => setFreezeEndDate(e.target.value)}
            />
          </div>

          {freezeStartDate && freezeEndDate && (
            <small className="text-info">
              Freezing period: {freezeStartDate} to {freezeEndDate}
            </small>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setFreezeModalVisible(false)}>
            Cancel
          </CButton>
          <CButton color="warning" onClick={handleFreezeSubmit}>
            Confirm Freeze
          </CButton>
        </CModalFooter>
      </CModal>
    </CContainer>
  );
};

export default MemberDetail;