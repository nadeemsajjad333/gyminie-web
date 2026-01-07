import {
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CRow,
  CSpinner
} from "@coreui/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllTermsApi } from "../../../api/supportpagesapi";
import logo from "../../../assets/images/gyminine-icon.jpg";

const TermsConditions = () => {
  const [loading, setLoading] = useState(true);
  const [termsContent, setTermsContent] = useState("");

  const fetchTermsApi = async () => {
    setLoading(true);
    try {
      const res = await getAllTermsApi();
      console.log('res on tearms',JSON.stringify(res))
      const termsEntry = res.find((item) => item.type === "terms");
      if (termsEntry && termsEntry.content) {
        setTermsContent(termsEntry.content);
      } else {
        setTermsContent("");
      }
    } catch (err) {
      console.error("Failed to load terms", err);
      setTermsContent("");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTermsApi();
  }, []);

  return (
    <div className="bg-light min-vh-100 pb-5">
      {/* Sticky Header */}
      <div className="bg-white border-bottom sticky-top py-3 mb-5 shadow-sm">
        <CContainer className="d-flex justify-content-between align-items-center">
          <Link to="/" className="d-flex align-items-center text-decoration-none">
            <img
              src={logo}
              alt="Logo"
              style={{ width: 40, height: 40 }}
              className="me-2 rounded-circle"
            />
            <span className="fw-bold text-dark fs-5">Gyminine Gym</span>
          </Link>
        </CContainer>
      </div>

      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={10} lg={8}>
            {/* Title Section */}
            <div className="text-center mb-4">
              <h1 className="display-5 fw-bold text-dark">
                Terms & Conditions
              </h1>
            </div>

            {/* Content Card */}
            <CCard className="shadow-sm border-0 rounded-4 overflow-hidden">
              <CCardBody className="p-4 p-md-5">
                {loading ? (
                  <div className="text-center py-5">
                    <CSpinner color="primary" variant="grow" />
                    <p className="mt-3 text-muted">Loading terms...</p>
                  </div>
                ) : termsContent ? (
                  <div
                    style={{
                      fontSize: "1.05rem",
                      lineHeight: "1.8",
                      // color: "#444",
                    }}
                    dangerouslySetInnerHTML={{ __html: termsContent }}
                  />
                ) : (
                  <div className="text-center text-muted py-5">
                    Terms & Conditions are currently unavailable.
                  </div>
                )}
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  );
};

export default TermsConditions;