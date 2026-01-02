import {
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CRow
} from "@coreui/react";
import { Link } from "react-router-dom";
import logo from "../../../assets/images/gyminine-icon.jpg";

const TermsConditions = () => {


  return (
    <div className="bg-light min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={6} lg={5}>
            <CCard className="shadow-lg border-0 rounded-4">
              <CCardBody className="p-5">
                {/* Logo */}
                <div className="text-center mb-4">
                  <Link to="/">
                    <img
                      src={logo} // Replace with your logo path
                      alt="Logo"
                      style={{ width: "80px", height: "80px" }}
                    />
                  </Link>
                </div>

                <h2 className="text-center mb-2 fw-bold">Terms &  Conditions</h2>
                <p className="text-center text-muted mb-4">Coming Soon!</p>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  );
};

export default TermsConditions;