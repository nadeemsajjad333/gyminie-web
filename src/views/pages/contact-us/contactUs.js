import {
    CCard,
    CCardBody,
    CCol,
    CContainer,
    CRow
} from "@coreui/react";
import { Link } from "react-router-dom";
import logo from "../../../assets/images/gyminine-icon.jpg";

const ContactUs = () => {
  return (
    <div className="bg-light min-vh-100 pb-5">
      {/* Header */}
      <div className="bg-white border-bottom sticky-top py-3 mb-5 shadow-sm">
        <CContainer className="d-flex justify-content-between align-items-center">
          <Link to="/" className="d-flex align-items-center text-decoration-none">
            <img
              src={logo}
              alt="Logo"
              style={{ width: 40, height: 40 }}
              className="me-2 rounded-circle"
            />
            <span className="fw-bold text-dark fs-5">Gyminine</span>
          </Link>
        </CContainer>
      </div>

      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={10} lg={6}>
            <div className="text-center mb-4">
              <h1 className="display-5 fw-bold text-dark">Contact Us</h1>
              <p className="text-muted">
                Feel free to reach out to us using the contact details below.
              </p>
            </div>

            <CCard className="shadow-sm border-0 rounded-4 text-center">
              <CCardBody className="p-4 p-md-5">
                {/* Email */}
                <div className="mb-4">
                  <h5 className="fw-semibold text-dark">Email</h5>
                  <a
                    href="mailto:info@gyminine.com"
                    className="text-primary fs-5 text-decoration-none"
                  >
                    info@gyminine.com
                  </a>
                </div>

                {/* Phone */}
                <div className="mb-4">
                  <h5 className="fw-semibold text-dark">Phone</h5>
                  <a
                    href="tel:+971501234567"
                    className="text-primary fs-5 text-decoration-none"
                  >
                    +966 556587676
                  </a>
                </div>

              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  );
};

export default ContactUs;
