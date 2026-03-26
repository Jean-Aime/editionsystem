import apiClient from '../../utils/apiClient';

export const paymentService = {
  createIntent: (data: any) =>
    apiClient.post('/api/payments/create-intent', data),
  
  confirm: (data: any) =>
    apiClient.post('/api/payments/confirm', data),
  
  getByBooking: (bookingId: string) =>
    apiClient.get(`/api/payments/booking/${bookingId}`),
  
  getAll: () =>
    apiClient.get('/api/payments'),
  
  refund: (paymentId: string, data: { amount?: number; reason?: string }) =>
    apiClient.post(`/api/payments/${paymentId}/refund`, data),
};
