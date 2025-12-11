// trainerApi.js
import api from './api';

// 🔹 Add new Member
export const addMemberApi = async (memberData) => {
  try {
    const response = await api.post('/admin/member/add', memberData);
    return response.data; 
    /* 
      {
        message: "Trainer added successfully",
        user: {
          name: "...",
          email: "...",
          role_id: 2,
          updated_at: "...",
          created_at: "...",
          id: 4
        }
      }
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to add member.' };
  }
};

export const getMemberListApi = async () => {
  try {
    const response = await api.get('/admin/member');
    return response.data; 
    /* 
      {
        data: [...],
        meta: { current_page, last_page, per_page, total }
      }
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch members' };
  }
};


export const getMemberbyIdApi = async (MemberId) => {
  try {
    const response = await api.get(`/admin/member/${MemberId}`);
    return response.data; 
    /* 
      {
        data: [...],
        meta: { current_page, last_page, per_page, total }
      }
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to get member.' };
  }
};

export const deleteMemberApi = async (MemberId) => {
  try {
    const response = await api.delete(`/admin/member/delete/${MemberId}`);
    // console.log(response)
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to delete member' };
  }
};

export const updateMemberApi = async (MemberId, memberData) => {
  try {
    const response = await api.put(`/admin/member/update/${MemberId}`, memberData);
    return response.data; 
    /* 
      {
        message: "Trainer added successfully",
        user: {
          name: "...",
          email: "...",
          role_id: 2,
          updated_at: "...",
          created_at: "...",
          id: 4
        }
      }
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to update member' };
  }
};