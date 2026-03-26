import apiClient from '../../utils/apiClient';

export const articleService = {
  getAll: () =>
    apiClient.get('/api/articles'),
  
  getBySlug: (slug: string) =>
    apiClient.get(`/api/articles/${slug}`),
  
  create: (data: any) =>
    apiClient.post('/api/articles', data),
  
  update: (id: string, data: any) =>
    apiClient.put(`/api/articles/${id}`, data),
  
  delete: (id: string) =>
    apiClient.delete(`/api/articles/${id}`),
};
