import {
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CRow,
  CSpinner,
} from "@coreui/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllTermsApi } from "../../../api/supportpagesapi"; // Reusing the same API (it fetches all pages)
import logo from "../../../assets/images/gyminine-icon.jpg";

const PrivacyPolicy = () => {
  const [loading, setLoading] = useState(true);
  const [privacyContent, setPrivacyContent] = useState("");

  const fetchPrivacyApi = async () => {
    setLoading(true);
    try {
      const res = await getAllTermsApi(); // This likely fetches all support pages (terms, privacy, support, etc.)
      console.log("res on privacy", JSON.stringify(res));

      const privacyEntry = res.find((item) => item.type === "privacy");
      if (privacyEntry && privacyEntry.content) {
        setPrivacyContent(privacyEntry.content);
      } else {
        setPrivacyContent("");
      }
    } catch (err) {
      console.error("Failed to load privacy policy", err);
      setPrivacyContent("");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrivacyApi();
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
              <h1 className="display-5 fw-bold text-dark">Privacy Policy</h1>
            </div>

            {/* Content Card */}
            <CCard className="shadow-sm border-0 rounded-4 overflow-hidden">
              <CCardBody className="p-4 p-md-5">
                {loading ? (
                  <div className="text-center py-5">
                    <CSpinner color="primary" variant="grow" />
                    <p className="mt-3 text-muted">Loading privacy policy...</p>
                  </div>
                ) : privacyContent ? (
                  <div
                    style={{
                      fontSize: "1.05rem",
                      lineHeight: "1.8",
                    }}
                    dangerouslySetInnerHTML={{ __html: privacyContent }}
                  />
                ) : (
                  <div className="text-center text-muted py-5">
                    Privacy Policy is currently unavailable.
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

export default PrivacyPolicy;