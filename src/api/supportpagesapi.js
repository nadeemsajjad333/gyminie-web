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
export const AddSupportApi = async (pageData) => {
  const { data } = await api.post('/admin/pages', pageData);
  return data;
};

export const UpdateSupportApi = async (id, pageData) => {
  const { data } = await api.put(`/admin/pages/${id}`, pageData);
  return data;
};

export const getSupportApi = async () => {
  const { data } = await api.get('/admin/pages?type=support');
  return data; // array, 0-1 items
};


/* ---------- With out Token  ---------- */


export const getAllTermsApi = async () => {
  const { data } = await api.get('/admin/show-pages');
  return data;               // array, 0-1 items
};