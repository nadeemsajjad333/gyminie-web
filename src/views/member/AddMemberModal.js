// AddMember.jsx  (or AddMemberModal.jsx)
import { cilEnvelopeClosed, cilPhone, cilUser } from '@coreui/icons';
import CIcon from '@coreui/icons-react';
import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CForm,
  CFormInput,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react';
import { useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import Select from 'react-select';
import countryList from 'react-select-country-list';
import { addMember } from '../../slice/memberSlice';
import { useToast } from '../../utils/ToastContext';

const AddMember = ({ onClose, onSuccess }) => {
  const { showToast } = useToast();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    branch_id: 1,           // default value – adjust if needed
    date_of_birth: '',
    gender: '',
    phone_number: '',
    nationality: '',        // will store country name (e.g. "Pakistan")
  });
  console.log('formData', formData)

  const [nationalityOption, setNationalityOption] = useState(null);

  // Memoized country list (contains { value: 'PK', label: 'Pakistan' }, etc.)
  const countryOptions = useMemo(() => {
    const list = countryList().getData();

    // Find and move Saudi Arabia to top
    const sa = list.find(c => c.value === 'SA');
    if (!sa) return list;

    const filtered = list.filter(c => c.value !== 'SA');

    return [sa, ...filtered];
  }, []); const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNationalityChange = (selected) => {
    setNationalityOption(selected);
    // Store full country name (most common choice for display & reports)
    setFormData((prev) => ({
      ...prev,
      nationality: selected ? selected.label : '',
    }));

    // Alternative: store ISO code instead (better for standardization):
    // nationality: selected ? selected.value : '',
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic client-side validation (optional – you can expand)
    if (!formData.name.trim() || !formData.email || !formData.date_of_birth || !formData.gender) {
      showToast('Please fill all required fields', 'warning');
      return;
    }

    try {
      await dispatch(addMember(formData)).unwrap();
      showToast('Member added successfully', 'success');
      if (onSuccess) onSuccess();
      onClose();
    } catch (err) {
      console.error('Add member error:', err);

      // Backend validation errors
      if (err?.errors) {
        if (err.errors.email) {
          showToast(err.errors.email[0], 'danger'); // 🔥 exact message
          return;
        }
      }

      // Fallback
      showToast(err?.message || 'Failed to add member', 'danger');
    }
  };

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4 shadow-sm">
          <CCardBody>
            <CForm onSubmit={handleSubmit}>
              {/* Full Name */}
              <CInputGroup className="mb-3">
                <CInputGroupText>
                  <CIcon icon={cilUser} />
                </CInputGroupText>
                <CFormInput
                  placeholder="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </CInputGroup>

              {/* Email */}
              <CInputGroup className="mb-3">
                <CInputGroupText>
                  <CIcon icon={cilEnvelopeClosed} />
                </CInputGroupText>
                <CFormInput
                  type="email"
                  placeholder="Email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </CInputGroup>

              {/* Date of Birth */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Date of Birth</CInputGroupText>
                <CFormInput
                  type="date"
                  name="date_of_birth"
                  value={formData.date_of_birth}
                  onChange={handleInputChange}
                  required
                />
              </CInputGroup>

              {/* Gender */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Gender</CInputGroupText>
                <CFormSelect
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </CFormSelect>
              </CInputGroup>

              {/* Phone Number */}
              <CInputGroup className="mb-3">
                <CInputGroupText>
                  <CIcon icon={cilPhone} />
                </CInputGroupText>
                <CFormInput
                  placeholder="Phone Number"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleInputChange}
                />
              </CInputGroup>

              {/* Nationality – searchable with flags */}
              <CInputGroup className="mb-4">
                <CInputGroupText>Nationality</CInputGroupText>
                <div style={{ flex: 1 }}>
                  <Select
                    options={countryOptions}
                    value={nationalityOption}
                    onChange={handleNationalityChange}
                    placeholder="Search country..."
                    isSearchable
                    isClearable
                    formatOptionLabel={(option) => (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span
                          className={`fi fi-${option.value.toLowerCase()}`}
                          style={{ fontSize: '1.4em' }}
                        />
                        <span>{option.label}</span>
                      </div>
                    )}
                    styles={{
                      control: (base) => ({
                        ...base,
                        borderColor: '#d8dbe0',
                        minHeight: '38px',
                        boxShadow: 'none',
                        '&:hover': { borderColor: '#b1b7c1' },
                      }),
                      menu: (base) => ({
                        ...base,
                        zIndex: 9999,
                      }),
                    }}
                  />
                </div>
              </CInputGroup>

              {/* Buttons */}
              <div className="d-flex justify-content-end gap-2">
                <CButton color="secondary" variant="outline" onClick={onClose}>
                  Cancel
                </CButton>
                <CButton color="primary" type="submit">
                  Add Member
                </CButton>
              </div>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  );
};

export default AddMember;