// OrderApi.js
import api from './api';

// 🔹 Add new Order
export const addOrderApi = async (orderData) => {
  try {
    const response = await api.post('/admin/orders', orderData);
    return response.data; 
    /* 
      {
  "member_id": 6,
  "package_id": 1,
  "trainer_id": 2,
  "order_date": "2025-08-19",
  "start_date": "2025-08-20",
  "status": "pending",
  "payment_status": "unpaid"
}
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to add order.' };
  }
};

export const getOrderListApi = async () => {
  try {
    const response = await api.get('/admin/orders');
    return response.data; 
    /* 
      {
        data: [...],
        meta: { current_page, last_page, per_page, total }
      }
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch orders' };
  }
};


export const getOrderbyIdApi = async (OrderId) => {
  try {
    const response = await api.get(`/admin/orders/${OrderId}`);
    return response.data; 
    /* 
      {
        data: [...],
        meta: { current_page, last_page, per_page, total }
      }
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch order.' };
  }
};

export const deleteOrderApi = async (OrderId) => {
  try {
    const response = await api.delete(`/admin/orders/${OrderId}`);
    // console.log(response)
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to delete order.' };
  }
};

export const updateOrderApi = async (OrderId, orderData) => {
  try {
    const response = await api.put(`/admin/orders/${OrderId}`, orderData);
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to update order.' };
  }
};