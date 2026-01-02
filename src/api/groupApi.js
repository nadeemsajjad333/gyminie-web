import api from './api';

// 🔹 Add new Group
export const addGroupApi = async (groupData) => {
  try {
    const response = await api.post('/admin/groups', groupData);
    return response.data; 
    /* 
    {
	"message": "Group created successfully",
	"data": {
		"title": "Developers Group",
		"type": "exercises",
		"status": "active",
		"updated_at": "2025-08-27T12:09:41.000000Z",
		"created_at": "2025-08-27T12:09:41.000000Z",
		"id": 3
	}
}
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to add Group!' };
  }
};

export const getGroupListApi = async () => {
  try {
    const response = await api.get('/admin/groups');
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch Group' };
  }
};

export const getGroupbyIdApi = async (GroupId) => {
  try {
    const response = await api.get(`/admin/groups/${GroupId}`);
    return response.data; 
    /* 
      {
	"id": 6,
	"title": "Core",
	"type": "exercises",
	"status": 0,
	"created_at": "2025-08-27T12:37:33.000000Z",
	"updated_at": "2025-08-27T12:46:17.000000Z"
}
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to get member.' };
  }
};

export const deleteGroupApi = async (GroupId) => {
  try {
    const response = await api.delete(`/admin/groups/${GroupId}`);
    // console.log(response)
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to delete Exercise.' };
  }
};

export const updateGroupApi = async (GroupId, GroupData) => {
  try {
    const response = await api.put(`/admin/groups/${GroupId}`, GroupData);
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to update exercise' };
  }
};