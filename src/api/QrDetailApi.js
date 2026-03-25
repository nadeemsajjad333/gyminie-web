// src/api/getqrdata.js   (or wherever you keep admin APIs)
import api from './api'; // your axios instance

// Get membership/order details
export const getUserMembershipDetail = async ({ user_id, order_id }) => {
  try {
    const response = await api.post('/admin/orders/detail', {
      user_id,
      order_id,
    });
    console.log('response of member',JSON.stringify(response))
    return response.data;
  } catch (error) {
    console.error('Membership detail error:', error);
    throw error.response?.data || { message: 'Failed to fetch membership details' };
  }
};

// Get booked class details
export const getUserBookedClassDetail = async ({ user_id, class_id }) => {
  try {
    const response = await api.post('/admin/booked-classes/detail', {
      user_id,
      class_id,
    });
    console.log('response of class',JSON.stringify(response))

    return response.data;
  } catch (error) {
    console.error('Booked class detail error:', error);
    throw error.response?.data || { message: 'Failed to fetch class details' };
  }
};


export const getUserAllDetail = async ({ user_id, }) => {
  try {
    const response = await api.post('/admin/user/full-details', {
      user_id,
    });
    // console.log('response of all data of user',JSON.stringify(response.data))
    return response.data;
  } catch (error) {
    console.error('user detail error:', error);
    throw error.response?.data || { message: 'Failed to fetch user details' };
  }
};