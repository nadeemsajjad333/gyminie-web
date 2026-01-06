import api from "./api";



export const AddTermConditionApi = async (memberData) => {
  try {
    const response = await api.post('/admin/pages', memberData);
    return response.data; 
 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to add member.' };
  }
};