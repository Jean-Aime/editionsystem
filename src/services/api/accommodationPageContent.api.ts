import apiClient from '../../utils/apiClient';

export const accommodationPageContentService = {
  getAll: () => apiClient.get('/api/accommodation-page-content'),
  
  getByResort: (resortId: string) => apiClient.get(`/api/accommodation-page-content/resort/${resortId}`),
  
  getById: (id: string) => apiClient.get(`/api/accommodation-page-content/${id}`),
  
  create: (data: any) => apiClient.post('/api/accommodation-page-content', data),
  
  update: (id: string, data: any) => apiClient.put(`/api/accommodation-page-content/${id}`, data),
  
  delete: (id: string) => apiClient.delete(`/api/accommodation-page-content/${id}`),
};
