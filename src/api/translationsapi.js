import api from './api';

// 🔹 Add new Group
export const addLanguagePageApi = async (LangData) => {
  try {
    const response = await api.post('/admin/translation-modules', LangData);
    return response.data; 
 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to add Page!' };
  }
};


export const getPagesListApi = async () => {
  try {
    const response = await api.get('/admin/translation-modules');
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch Pages' };
  }
};
export const addTranslationApi = async (translationData) => {
  try {
    const response = await api.post('/admin/language-translations', translationData)
    return response.data
  } catch (error) {
    throw error.response?.data || { message: 'Failed to add translation!' }
  }
}

export const getAllTranslationsApi = async () => {
  try {
    const response = await api.get('/admin/language-translations');
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch Translation' };
  }
};

export const getAllTranslationsApiNoToke = async () => {
  try {
    const response = await api.get('/admin/get-language-translation');
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch Translation' };
  }
};

export const updateTranslationApi = async (id, translationData) => {
  try {
    const response = await api.put(`/admin/language-translations/${id}`, translationData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to update translation!' };
  }
};