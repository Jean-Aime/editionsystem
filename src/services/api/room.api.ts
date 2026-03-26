import apiClient from '../../utils/apiClient';

export const roomService = {
  getByResort: (resortId: string) =>
    apiClient.get(`/api/rooms/resort/${resortId}`),
  
  getById: (id: string) =>
    apiClient.get(`/api/rooms/${id}`),
  
  create: (data: any) =>
    apiClient.post('/api/rooms', data),
  
  update: (id: string, data: any) =>
    apiClient.put(`/api/rooms/${id}`, data),
  
  delete: (id: string) =>
    apiClient.delete(`/api/rooms/${id}`),
};
