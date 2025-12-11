// OrderApi.js
import api from './api';

// 🔹 Add new booking
export const addBookingApi = async (bookingData) => {
  try {
    const response = await api.post('/admin/book-classes', bookingData);
    return response.data; 
    /* 
      {
	"message": "Class booked successfully",
	"booking": {
		"class_id": 8,
		"order_id": 25,
		"member_id": 4,
		"status": "active",
		"booking_number": "BK2509-Gyminine-424",
		"updated_at": "2025-09-01T10:21:25.000000Z",
		"created_at": "2025-09-01T10:21:25.000000Z",
		"id": 4,
		"class": {
			"id": 8,
			"exercise_id": 1,
			"trainer_id": 10,
			"name": "Strength",
			"description": "Strength is the Best!!",
			"slots": 19,
			"date": "2025-09-09",
			"start_time": "14:30:00",
			"end_time": null,
			"duration": 60,
			"day": null,
			"created_at": "2025-09-01T10:19:57.000000Z",
			"updated_at": "2025-09-01T10:19:57.000000Z"
		},
		"order": {
			"id": 25,
			"booking_number": "BK2509-Gyminine-686",
			"member_id": 4,
			"package_id": 1,
			"start_date": "2025-09-01",
			"end_date": "2025-11-30",
			"price": "1500.00",
			"status": "active",
			"payment_status": "paid",
			"created_at": "2025-09-01T09:55:19.000000Z",
			"updated_at": "2025-09-01T09:55:19.000000Z"
		}
	}
}
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to add class booking.' };
  }
};

export const getBookingListApi = async () => {
  try {
    const response = await api.get('/admin/book-classes');
    // console.log('response',JSON.stringify(response))

    return response.data; 
    /* 
      {
        data: [...],
        meta: { current_page, last_page, per_page, total }
      }
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch class booking' };
  }
};


export const getBookingbyIdApi = async (bookId) => {
  try {
    const response = await api.get(`/admin/book-classes/${bookId}`);
    return response.data; 
    /* 
      {
        data: [...],
        meta: { current_page, last_page, per_page, total }
      }
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch class booking.' };
  }
};

export const deleteBookingApi = async (bookId) => {
  try {
    const response = await api.delete(`/admin/book-classes/${bookId}`);
    // console.log(response)
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to delete class booking.' };
  }
};

export const updateBookingApi = async (bookId, bookingData) => {
  try {
    const response = await api.put(`/admin/book-classes/${bookId}`, bookingData);
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to update book order.' };
  }
};