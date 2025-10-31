// trainerApi.js
import api from './api';

// 🔹 Add new trainer
export const addTrainerApi = async (trainerData) => {
  try {
    const response = await api.post('/admin/trainer/add', trainerData);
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
    throw error.response?.data || { message: 'Failed to add trainer' };
  }
};

export const getTrainerListApi = async () => {
  try {
    const response = await api.get('/admin/trainer');
    return response.data; 
    /* 
      {
        data: [...],
        meta: { current_page, last_page, per_page, total }
      }
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch trainers' };
  }
};


export const getTrainerbyIdApi = async (TrainerId) => {
  try {
    const response = await api.get(`/admin/trainer/${TrainerId}`);
    return response.data; 
    /* 
      {
        data: [...],
        meta: { current_page, last_page, per_page, total }
      }
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch trainers' };
  }
};

export const deleteTrainerApi = async (TrainerId) => {
  try {
    const response = await api.delete(`/admin/trainer/delete/${TrainerId}`);
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch trainers' };
  }
};

export const updateTrainerApi = async (TrainerId, trainerData) => {
  try {
    const response = await api.put(`/admin/trainer/update/${TrainerId}`, trainerData);
    return response.data; 
    /* 
      {
        message: "Trainer added successfully",
        trainer: {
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
    throw error.response?.data || { message: 'Failed to add trainer' };
  }
};