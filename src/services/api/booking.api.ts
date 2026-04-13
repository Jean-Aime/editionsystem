import apiClient from '../../utils/apiClient';

export const bookingService = {
  checkAvailability: (params: any) =>
    apiClient.get(`/api/bookings/availability?${new URLSearchParams(params)}`),
  
  create: (data: any) =>
    apiClient.post('/api/bookings', data),
  
  getMyBookings: () =>
    apiClient.get('/api/bookings/my-bookings'),
  
  getById: (id: string) =>
    apiClient.get(`/api/bookings/${id}`),
  
  getAllBookings: (params?: any) => {
    const query = params ? `?${new URLSearchParams(params)}` : '';
    return apiClient.get(`/api/bookings/admin/all${query}`);
  },
  
  updateStatus: (id: string, status: string) =>
    apiClient.patch(`/api/bookings/${id}/status`, { status }),

  deleteBooking: (id: string) =>
    apiClient.delete(`/api/bookings/${id}`),
};
