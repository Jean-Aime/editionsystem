import apiClient from '../../utils/apiClient';

export const dashboardService = {
  getStats: () => apiClient.get('/api/dashboard/stats'),
};
