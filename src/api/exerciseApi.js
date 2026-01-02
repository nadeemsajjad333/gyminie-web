import api from './api';

// 🔹 Add new exercise
export const addExerciseApi = async (exerciseData) => {
  try {
    const response = await api.post('/admin/exercises', exerciseData);
    return response.data; 
    /* 
    {
	"message": "Exercise created successfully",
	"data": {
		"group_id": 8,
		"name": "Bicep Curl",
		"description": "Do 20 reps",
		"visibility": "public",
		"status": false,
		"amount": 50,
		"points": 10,
		"duration": 15,
		"updated_at": "2025-08-27T13:23:46.000000Z",
		"created_at": "2025-08-27T13:23:46.000000Z",
		"id": 3,
		"group": {
			"id": 8,
			"title": "Strength",
			"type": "exercises",
			"status": 1,
			"created_at": "2025-08-27T12:53:10.000000Z",
			"updated_at": "2025-08-27T12:53:22.000000Z"
		}
	}
}
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to add Exercise' };
  }
};

export const getExerciseListApi = async () => {
  try {
    const response = await api.get('/admin/exercises');
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch Exercises' };
  }
};


export const deleteExerciseApi = async (ExerciseId) => {
  try {
    const response = await api.delete(`/admin/exercises/${ExerciseId}`);
    // console.log(response)
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to delete Exercise.' };
  }
};

export const updateExerciseApi = async (ExerciseId, exerciseData) => {
  try {
    const response = await api.put(`/admin/exercises/${ExerciseId}`, exerciseData);
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to update exercise' };
  }
};