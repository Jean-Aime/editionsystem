import apiClient from '../../utils/apiClient';

export const resortService = {
  getAll: () =>
    apiClient.get('/api/resorts'),
  
  getById: (id: string) =>
    apiClient.get(`/api/resorts/${id}`),
  
  getBySlug: (slug: string) =>
    apiClient.get(`/api/resorts/${slug}`),
  
  getRooms: (slug: string) =>
    apiClient.get(`/api/resorts/${slug}/rooms`),
  
  create: (data: any) =>
    apiClient.post('/api/resorts', data),
  
  update: (id: string, data: any) =>
    apiClient.put(`/api/resorts/${id}`, data),
  
  delete: (id: string) =>
    apiClient.delete(`/api/resorts/${id}`),
};
