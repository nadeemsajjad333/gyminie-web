import api from './api';

// 🔹 Add new Type
export const addTypeApi = async (typeData) => {
  try {
    const response = await api.post('/admin/types', typeData);
    return response.data; 
    /* 
    {
	"message": "Type created successfully",
	"data": {
		"title": "Classes Package",
		"status": true,
		"updated_at": "2025-08-28T10:30:20.000000Z",
		"created_at": "2025-08-28T10:30:20.000000Z",
		"id": 3
	}
}
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to add Package Type!' };
  }
};

export const getTypeListApi = async () => {
  try {
    const response = await api.get('/admin/types');
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch Package Types' };
  }
};

export const getTypebyIdApi = async (typeId) => {
  try {
    const response = await api.get(`/admin/types/${typeId}`);
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to get Package Type.' };
  }
};

export const deleteTypeApi = async (typeId) => {
  try {
    const response = await api.delete(`/admin/types/${typeId}`);
    // console.log(response)
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to delete Package type.' };
  }
};

export const updateTypeApi = async (typeId, typeData) => {
  try {
    const response = await api.put(`/admin/types/${typeId}`, typeData);
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to update Package Type.' };
  }
};