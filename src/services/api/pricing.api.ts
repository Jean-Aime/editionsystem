import apiClient from '../../utils/apiClient';

export const pricingService = {
  getRoomPricing: (roomId: string) =>
    apiClient.get(`/api/pricing/rooms/${roomId}`),
  
  getPricingCalendar: (roomId: string, startDate?: string, endDate?: string) => {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    const query = params.toString() ? `?${params.toString()}` : '';
    return apiClient.get(`/api/pricing/rooms/${roomId}/calendar${query}`);
  },
  
  calculatePrice: (roomId: string, checkIn: string, checkOut: string) =>
    apiClient.get(`/api/pricing/rooms/${roomId}/calculate?checkIn=${checkIn}&checkOut=${checkOut}`),
  
  createPricing: (roomId: string, data: any) =>
    apiClient.post(`/api/pricing/rooms/${roomId}`, data),
  
  updatePricing: (id: string, data: any) =>
    apiClient.put(`/api/pricing/${id}`, data),
  
  deletePricing: (id: string) =>
    apiClient.delete(`/api/pricing/${id}`),
};
