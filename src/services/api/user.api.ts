import apiClient from '../../utils/apiClient';

export const userService = {
  getAll: () =>
    apiClient.get('/api/users'),
  
  getById: (id: string) =>
    apiClient.get(`/api/users/${id}`),
  
  create: (data: any) =>
    apiClient.post('/api/users', data),
  
  update: (id: string, data: any) =>
    apiClient.put(`/api/users/${id}`, data),
  
  delete: (id: string) =>
    apiClient.delete(`/api/users/${id}`),
};
