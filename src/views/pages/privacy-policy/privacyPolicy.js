import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CRow,
  CSpinner
} from "@coreui/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllTranslationsApiNoToke } from "../../../api/translationsapi";
import logo from "../../../assets/images/gyminine-icon.jpg";

const PrivacyPolicy = () => {
  const [loading, setLoading] = useState(false);
  const [allTranslations, setAllTranslations] = useState([]);
  const [lang, setLang] = useState("en"); // en | ar

  const fetchTranslations = async () => {
    setLoading(true);
    try {
      const res = await getAllTranslationsApiNoToke();
      setAllTranslations(res || []);
    } catch (err) {
      console.error("Failed to load translations", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTranslations();
  }, []);

  const privacyText = allTranslations.find(
    (text) => text.translation_key === "privacy_policy"
  );

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  };

  const policyContent =
    lang === "en"
      ? privacyText?.translation_en_value
      : privacyText?.translation_ar_value;

  return (
    <div className="bg-light min-vh-100 pb-5">
      {/* Modern Simple Header */}
      <div className="bg-white border-bottom sticky-top py-3 mb-5 shadow-sm">
        <CContainer className="d-flex justify-content-between align-items-center">
          <Link to="/" className="d-flex align-items-center text-decoration-none">
            <img src={logo} alt="Logo" style={{ width: 40, height: 40 }} className="me-2 rounded-circle" />
            <span className="fw-bold text-dark fs-5">Gyminine</span>
          </Link>
          <CButton
            color="dark"
            variant="outline"
            shape="rounded-pill"
            size="sm"
            onClick={handleToggleLanguage}
            className="px-4"
          >
            {lang === "en" ? "العربية" : "English"}
          </CButton>
        </CContainer>
      </div>

      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={10} lg={8}>
            <div className="text-center mb-4">
               <h1 className="display-5 fw-bold text-dark">
                {lang === "en" ? "Privacy Policy" : "سياسة الخصوصية"}
              </h1>
              
            </div>

            <CCard className="shadow-sm border-0 rounded-4 overflow-hidden">
              <CCardBody className="p-4 p-md-5">
                {loading ? (
                  <div className="text-center py-5">
                    <CSpinner color="primary" variant="grow" />
                    <p className="mt-3 text-muted">Loading policy...</p>
                  </div>
                ) : (
                  <div
                    style={{
                      whiteSpace: "pre-line",
                      direction: lang === "ar" ? "rtl" : "ltr",
                      textAlign: lang === "ar" ? "right" : "left",
                      fontSize: "1.1rem",
                      lineHeight: "1.8",
                      color: "#444",
                    }}
                  >
                    {policyContent || (
                        <div className="text-center text-muted py-5">
                            {lang === "en" ? "Privacy policy content is currently unavailable." : "محتوى سياسة الخصوصية غير متوفر حالياً."}
                        </div>
                    )}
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