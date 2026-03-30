import apiClient from '../../utils/apiClient';

export const experienceService = {
  getAll: () =>
    apiClient.get('/api/experiences'),
  
  getByResort: (resortId: string) =>
    apiClient.get(`/api/experiences/resort/${resortId}`),
  
  getById: (id: string) =>
    apiClient.get(`/api/experiences/${id}`),
  
  create: (data: any) =>
    apiClient.post('/api/experiences', data),
  
  update: (id: string, data: any) =>
    apiClient.put(`/api/experiences/${id}`, data),
  
  delete: (id: string) =>
    apiClient.delete(`/api/experiences/${id}`),
};
