import apiClient from '../../utils/apiClient';

export const authService = {
  login: (email: string, password: string) =>
    apiClient.post('/api/auth/login', { email, password }),
  
  register: (userData: any) =>
    apiClient.post('/api/auth/register', userData),
  
  getProfile: () =>
    apiClient.get('/api/auth/profile'),
  
  updateProfile: (data: any) =>
    apiClient.put('/api/auth/profile', data),
};
