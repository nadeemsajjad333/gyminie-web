import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CForm,
  CFormInput,
  CFormSelect,
  CFormSwitch,
  CFormTextarea,
  CInputGroup,
  CInputGroupText,
  CRow
} from "@coreui/react";
import { useEffect, useState } from "react";
import { addPackageApi } from "../../api/packageApi";
import { getTypeListApi } from "../../api/typeApi";
import { useToast } from "../../utils/ToastContext";

const AddPackages = ({ onClose, onSuccess }) => {
  const { showToast } = useToast();
  const [preview, setPreview] = useState(null);
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    total_classes: "",
    classes_per_day: "",
    duration: "",
    price: "",
    type_id: "",
    status: 1,
    image: null,
  });

  // New local state — only lives in this form (not sent to API)
  const [hasGroup, setHasGroup] = useState(false);
  const [groupSize, setGroupSize] = useState(""); // "2", "3", "4" or ""
  console.log("groupSize:", groupSize);
  const fetchDropdown = async () => {
    setLoading(true);
    try {
      const res = await getTypeListApi();
      setTypes(res || []);
    } catch (err) {
      console.error("Error fetching packages type list:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDropdown();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const fd = new FormData();
      fd.append("name", formData.name);
      fd.append("description", formData.description);
      fd.append("total_classes", Number(formData.total_classes));
      fd.append("classes_per_day", Number(formData.classes_per_day));
      fd.append("duration", Number(formData.duration));
      fd.append("price", Number(formData.price));
      fd.append("type_id", formData.type_id);
      fd.append("status", formData.status ? 1 : 0);

      if (formData.image) {
        fd.append("image", formData.image);
      }
      fd.append("group_size", hasGroup ? groupSize : "");
      // ────────────────────────────────────────
      // We do NOT send hasGroup or groupSize to backend
      // ────────────────────────────────────────

      const res = await addPackageApi(fd);
      showToast("Package Successfully Added!!", "success");

      if (onSuccess) onSuccess(res);
      onClose();
    } catch (err) {
      console.error(err);
      showToast(err.message || "Error adding package", "danger");
    }
  };

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardBody>
            <CForm onSubmit={handleSubmit}>

              {/* Image Upload */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Image</CInputGroupText>
                <CFormInput
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    setFormData({ ...formData, image: file });
                    if (file) setPreview(URL.createObjectURL(file));
                  }}
                />
              </CInputGroup>
              {preview && (
                <div className="mb-4">
                  <img
                    src={preview}
                    alt="Preview"
                    style={{
                      width: "120px",
                      height: "120px",
                      borderRadius: "8px",
                      objectFit: "cover",
                      border: "1px solid #ddd",
                    }}
                  />
                </div>
              )}

              {/* Name */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Name</CInputGroupText>
                <CFormInput
                  placeholder="Package Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </CInputGroup>

              {/* Description */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Description</CInputGroupText>
                <CFormTextarea
                  placeholder="Package Description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  required
                />
              </CInputGroup>

              {/* Classes */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Total Classes</CInputGroupText>
                <CFormInput
                  type="number"
                  placeholder="Number of Classes"
                  name="total_classes"
                  value={formData.total_classes}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </CInputGroup>

              <CInputGroup className="mb-3">
                <CInputGroupText>Classes Per Day</CInputGroupText>
                <CFormInput
                  type="number"
                  placeholder="No of Classes in a Day"
                  name="classes_per_day"
                  value={formData.classes_per_day}
                  onChange={handleChange}
                  min="1"
                  max="5"
                  required
                />
              </CInputGroup>

              {/* ──────────────── NEW TOGGLE + CONDITIONAL DROPDOWN ──────────────── */}
              <div className="mb-4">
                <CFormSwitch
                  id="hasGroupSwitch"
                  label="This is a group package?"
                  checked={hasGroup}
                  onChange={(e) => {
                    setHasGroup(e.target.checked);
                    if (!e.target.checked) {
                      setGroupSize(""); // reset selection when turning off
                    }
                  }}
                />
              </div>

              {hasGroup && (
                <CInputGroup className="mb-4">
                  <CInputGroupText>Group Size</CInputGroupText>
                  <CFormSelect
                    value={groupSize}
                    onChange={(e) => setGroupSize(e.target.value)}
                    required={hasGroup}   // makes it mandatory when toggle is on
                  >
                    <option value="">Select group size</option>
                    <option value="2">2 people</option>
                    <option value="3">3 people</option>
                    <option value="4">4 people</option>
                  </CFormSelect>
                </CInputGroup>
              )}


              {/* Duration */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Duration (days)</CInputGroupText>
                <CFormInput
                  type="number"
                  placeholder="Duration in days"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </CInputGroup>

              {/* Price */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Price</CInputGroupText>
                <CFormInput
                  type="number"
                  placeholder="Price"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  required
                />
              </CInputGroup>

              {/* Type */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Package Type</CInputGroupText>
                <CFormSelect
                  value={formData.type_id}
                  name="type_id"
                  onChange={handleChange}
                >
                  <option value="">Select Package Type</option>
                  {types.map((ex) => (
                    <option key={ex.id} value={ex.id}>
                      {ex.title}
                    </option>
                  ))}
                </CFormSelect>
              </CInputGroup>

              {/* Status */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Status</CInputGroupText>
                <CFormSelect
                  name="status"
                  value={formData.status ? "true" : "false"}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value === "true",
                    })
                  }
                >
                  <option value="true">Active</option>
                  <option value="false">Inactive</option>
                </CFormSelect>
              </CInputGroup>

              <div className="d-flex justify-content-end">
                <CButton color="secondary" onClick={onClose}>
                  Cancel
                </CButton>
                <CButton className="ms-2" color="primary" type="submit">
                  Add Package
                </CButton>
              </div>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  );
};

export default AddPackages;