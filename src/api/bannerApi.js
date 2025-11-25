import api from "./api";

export const addBannerApi = async (formData) => {
  try {
    const response = await api.post('/admin/banners', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    console.log('response',JSON.stringify(response))
    return response.data;
  } catch (error) {
    console.log('error',error)

    throw error.response?.data || { message: 'Failed to add Banner.' };
  }
};


export const getBannerListApi = async () => {
  try {
    const response = await api.get('/admin/banners');
    console.log('response of get banner data',response)
    return response.data; 
    
  } catch (error) {
    console.log('error of get banner api',error)
    throw error.response?.data || { message: 'Failed to fetch classes' };
  }
};


export const deleteBannerApi = async (BannerId) => {
  try {
    const response = await api.delete(`/admin/banners/${BannerId}`);
    console.log(response)
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to delete Banner.' };
  }
};


export const updateBannerApi = async (BannerId, bannerData) => {
  try {
    // Spoof PUT as POST + _method for Laravel + files
    const response = await api.post(`/admin/banners/${BannerId}`, bannerData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to update Banner' };
  }
};