import api from "./api";

/* ---------- TERMS ---------- */
export const AddTermConditionApi = async (pageData) => {
  const { data } = await api.post('/admin/pages', pageData);
  return data;
};
export const UpdateTermConditionApi = async (id, pageData) => {
  const { data } = await api.put(`/admin/pages/${id}`, pageData);
  return data;
};
export const getTermsApi = async () => {
  const { data } = await api.get('/admin/pages?type=terms');
  return data;               // array, 0-1 items
};

/* ---------- PRIVACY ---------- */
export const AddPrivacyPolicyApi = async (pageData) => {
  const { data } = await api.post('/admin/pages', pageData);
  return data;
};
export const UpdatePrivacyPolicyApi = async (id, pageData) => {
  const { data } = await api.put(`/admin/pages/${id}`, pageData);
  return data;
};
export const getPrivacyApi = async () => {
  const { data } = await api.get('/admin/pages?type=privacy');
  return data;               // array, 0-1 items
};
/* ---------- SUPPORT PAGE ---------- */

export const addSupportFAQApi = async (faqData) => {
  const { data } = await api.post('/admin/support-pages/supports', faqData);
  return data;
};

// Get all FAQ entries (for admin list)


export const getSupportFAQListApi = async () => {
  try {
    const response = await api.get('/admin/support-pages');
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch Group' };
  }
};


// Update existing FAQ
export const updateSupportFAQApi = async (id, faqData) => {
  const { data } = await api.put(`/admin/support-pages/supports/${id}`, faqData);
  return data;
};

// Delete FAQ
export const deleteSupportFAQApi = async (id) => {
  const { data } = await api.post(`/admin/support-pages/supports/${id}`);
  return data;
};
/* ---------- With out Token  ---------- */


export const getAllTermsApi = async () => {
  const { data } = await api.get('/admin/show-pages');
  return data;               // array, 0-1 items
};