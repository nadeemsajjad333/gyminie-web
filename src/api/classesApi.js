// trainerApi.js
import api from './api';

// 🔹 Add new Class
export const addClassApi = async (classData) => {
  try {
    const response = await api.post('/admin/gym-classes', classData);
    return response.data; 
    /* 
      {
	"exercise_id": 1,
	"name": "flexibility class",
	"description": "A relaxing yoga session for flexibility and mindfulness.",
	"date": "2025-08-21",
	"time": "07:30",
	"duration": 60,
	"slots": 20,
	"updated_at": "2025-08-27T14:50:03.000000Z",
	"created_at": "2025-08-27T14:50:03.000000Z",
	"id": 3
}
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to add class.' };
  }
};

export const getClassesListApi = async () => {
  try {
    const response = await api.get('/admin/gym-classes');
    return response.data; 
    /* 
      {
        data: [...],
        meta: { current_page, last_page, per_page, total }
      }
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch classes' };
  }
};


export const getClassbyIdApi = async (ClassId) => {
  try {
    const response = await api.get(`/admin/gym-classes/${ClassId}`);
    return response.data; 
    /* 
      {
        data: [...],
        meta: { current_page, last_page, per_page, total }
      }
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to get class.' };
  }
};

export const deleteClassApi = async (ClassId) => {
  try {
    const response = await api.delete(`/admin/gym-classes/${ClassId}`);
    // console.log(response)
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to delete class.' };
  }
};

export const updateClassApi = async (ClassId, classData) => {
  try {
    const response = await api.patch(`/admin/gym-classes/update/${ClassId}`, classData);
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to update class' };
  }
};
