// trainerApi.js
import api from './api';

// 🔹 Add new Package
export const addPackageApi = async (packageData) => {
  try {
    const response = await api.post('/admin/packages', packageData);
    return response.data; 
    /* 
    {
	"message": "Package created successfully",
	"data": {
		"name": "Platnium Membership",
		"description": "Access to all gym facilities including pool and sauna",
		"classes": 30,
		"duration": 30,
		"price": 7999.99,
		"type": "membership",
		"status": true,
		"updated_at": "2025-08-19T08:34:14.000000Z",
		"created_at": "2025-08-19T08:34:14.000000Z",
		"id": 2
	}
}
    */
  } catch (error) {
    throw error.response?.data || { message: 'Failed to add package' };
  }
};

export const getPackageListApi = async () => {
  try {
    const response = await api.get('/admin/packages');
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch packages' };
  }
};


export const deletePackageApi = async (PackageId) => {
  try {
    const response = await api.delete(`/admin/packages/${PackageId}`);
    // console.log(response)
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to delete package.' };
  }
};

export const updatePackageApi = async (PackageId, packageData) => {
  try {
    const response = await api.put(`/admin/packages/${PackageId}`, packageData);
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to update package' };
  }
};