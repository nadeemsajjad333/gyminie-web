import api from "./api";

export const freezeBookingApi = async (payload) => {
  const response = await api.post("/admin/member/freeze", payload);
  return response.data;  
};

export const unfreezeBookingApi = async (payload) => {
  const response = await api.post(`/admin/member/unfreeze`,payload);
  return response.data;
};