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
import Select from 'react-select'; // Make sure this is installed: npm install react-select
import { addOrderApi } from '../../api/orderApi';
import { useToast } from '../../utils/ToastContext';

const AddOrder = ({ members, packages, onClose, onSuccess }) => {
  const { showToast } = useToast();
  const today = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    package_id: '',
    start_date: today,
    member_id: '',              // used only for single packages
    selectedMembers: [],        // used only for group packages (array of IDs)
    status: 'active',
    payment_status: 'unpaid',
  });

  // Find the currently selected package object
  const selectedPackage = useMemo(() => {
    return packages.find((p) => p.id === Number(formData.package_id));
  }, [formData.package_id, packages]);

  const isGroupPackage = !!selectedPackage?.group_size && Number(selectedPackage.group_size) >= 2;
  const requiredGroupSize = isGroupPackage ? Number(selectedPackage.group_size) : 1;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleMultiSelectChange = (selectedOptions) => {
    const selectedIds = selectedOptions ? selectedOptions.map((opt) => opt.value) : [];
    setFormData((prev) => ({ ...prev, selectedMembers: selectedIds }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (isGroupPackage) {
      if (formData.selectedMembers.length !== requiredGroupSize) {
        showToast(
          `Please select exactly ${requiredGroupSize} member${requiredGroupSize > 1 ? 's' : ''} for this group package`,
          'warning'
        );
        return;
      }
    } else {
      if (!formData.member_id) {
        showToast('Please select a member', 'warning');
        return;
      }
    }

    if (!formData.package_id || !formData.start_date) {
      showToast('Please fill all required fields', 'warning');
      return;
    }

    try {
      // Build payload depending on single or group
      const payload = {
        package_id: Number(formData.package_id),
        start_date: formData.start_date,
        status: formData.status,
        payment_status: formData.payment_status,
      };

      if (isGroupPackage) {
        payload.members = formData.selectedMembers; // array
      } else {
        payload.member_id = Number(formData.member_id); // single id
      }

      const res = await addOrderApi(payload);
      showToast(res.message || 'Order added successfully', 'success');
      if (onSuccess) onSuccess(res);
      onClose();
    } catch (err) {
      console.error(err);
      showToast(err?.response?.data?.message || 'Error adding order', 'danger');
    }
  };

  // Prepare options for react-select
  const memberOptions = members.map((m) => ({
    value: m.id,
    label: m.user?.name || 'Unnamed member',
  }));

  // Current selected values for react-select
  const selectedValues = memberOptions.filter((opt) =>
    formData.selectedMembers.includes(opt.value)
  );

  const tooMany = formData.selectedMembers.length > requiredGroupSize;
  const wrongCount =
    formData.selectedMembers.length !== requiredGroupSize &&
    formData.selectedMembers.length > 0;

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardBody>
            <CForm onSubmit={handleSubmit}>
              {/* Package Selection */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Package</CInputGroupText>
                <CFormSelect
                  name="package_id"
                  value={formData.package_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Package</option>
                  {packages.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} – {p.price} SAR
                      {p.group_size && Number(p.group_size) >= 2 && ` (Group of ${p.group_size})`}
                    </option>
                  ))}
                </CFormSelect>
              </CInputGroup>

              {/* Member(s) – conditional single vs multi */}
              <div className="mb-4">
                {isGroupPackage ? (
                  <>
                    <label className="form-label d-block mb-2">
                      Select exactly {requiredGroupSize} member{requiredGroupSize > 1 ? 's' : ''}
                    </label>

                    <Select
                      isMulti
                      options={memberOptions}
                      value={selectedValues}
                      onChange={handleMultiSelectChange}
                      placeholder="Search members..."
                      isSearchable
                      noOptionsMessage={() => 'No members found'}
                      isOptionDisabled={(option) =>
                        formData.selectedMembers.length >= requiredGroupSize &&
                        !formData.selectedMembers.includes(option.value)
                      }
                      styles={{
                        control: (base) => ({
                          ...base,
                          borderColor: tooMany || wrongCount ? '#dc3545' : '#ced4da',
                          boxShadow: tooMany || wrongCount ? '0 0 0 0.2rem rgba(220,53,69,.25)' : null,
                        }),
                        menu: (base) => ({
                          ...base,
                          zIndex: 9999,
                        }),
                      }}
                      closeMenuOnSelect={false}
                      hideSelectedOptions={false}
                    />

                    <small className="text-muted d-block mt-2">
                      Selected: {formData.selectedMembers.length} / {requiredGroupSize}
                    </small>
                  </>
                ) : (
                  <CInputGroup className="mb-3">
                    <CInputGroupText>Member</CInputGroupText>
                    <CFormSelect
                      name="member_id"
                      value={formData.member_id}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Member</option>
                      {members.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.user?.name}
                        </option>
                      ))}
                    </CFormSelect>
                  </CInputGroup>
                )}
              </div>

              {/* Start Date */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Start Date</CInputGroupText>
                <CFormInput
                  type="date"
                  name="start_date"
                  value={formData.start_date}
                  onChange={handleChange}
                  min={today}
                  required
                />
              </CInputGroup>

              {/* Status */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Status</CInputGroupText>
                <CFormSelect
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </CFormSelect>
              </CInputGroup>

              {/* Payment Status */}
              <CInputGroup className="mb-3">
                <CInputGroupText>Payment Status</CInputGroupText>
                <CFormSelect
                  name="payment_status"
                  value={formData.payment_status}
                  onChange={handleChange}
                >
                  <option value="unpaid">Unpaid</option>
                  <option value="paid">Paid</option>
                </CFormSelect>
              </CInputGroup>

              <div className="d-flex justify-content-end gap-2">
                <CButton color="secondary" onClick={onClose}>
                  Cancel
                </CButton>
                <CButton color="primary" type="submit">
                  Add Order
                </CButton>
              </div>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  );
};

export default AddOrder;