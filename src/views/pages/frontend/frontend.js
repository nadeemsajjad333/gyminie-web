import {
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CRow
} from "@coreui/react";
import { Link } from "react-router-dom";
import logo from "../../../assets/images/gyminine-icon.jpg";
import { getAuthToken } from "../../../utils/auth";


const Frontend = () => {
  const token = getAuthToken();
console.log('token front end',token)
  return (
    <div className="bg-light min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={6} lg={5}>
            <CCard className="shadow-lg border-0 rounded-4">
              <CCardBody className="p-5">
                {/* Logo */}
                <div className="text-center mb-4">
                  <img
                    src={logo} // Replace with your logo path
                    alt="Logo"
                    style={{ width: "80px", height: "80px" }}
                  />
                </div>

                <h2 className="text-center mb-2 fw-bold">Gyminine</h2>
                <p className="text-center text-muted mb-8">Coming Soon!</p>
                <p className="text-center text-muted m-0">
                  <Link to="/login" className="text-muted hover:text-primary">Login</Link>
                  <span className="mx-2">|</span>
                  <Link to="/terms-conditions" className="text-muted hover:text-primary">Terms & Conditions</Link>
                  <span className="mx-2">|</span>
                  <Link to="/privacy-policy" className="text-muted">Privacy Policy</Link>

                      <span className="mx-2">|</span>
                  <Link to="/contact-us" className="text-muted">Contact us</Link>
                </p>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  );
};

export default Frontend;