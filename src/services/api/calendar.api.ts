import apiClient from '../../utils/apiClient';

export const calendarService = {
  blockDates: (data: any) =>
    apiClient.post('/api/calendar/block', data),
  
  getBlockedDates: (roomId: string) => {
    console.log('Calendar service - getBlockedDates called with roomId:', roomId);
    return apiClient.get(`/api/calendar/blocks/${roomId}`);
  },
  
  deleteBlock: (id: number) =>
    apiClient.delete(`/api/calendar/block/${id}`),
  
  setPriceOverride: (data: any) =>
    apiClient.post('/api/calendar/price', data),
  
  getPriceOverrides: (roomId: string) => {
    console.log('Calendar service - getPriceOverrides called with roomId:', roomId);
    return apiClient.get(`/api/calendar/prices/${roomId}`);
  },
  
  deletePriceOverride: (id: number) =>
    apiClient.delete(`/api/calendar/price/${id}`),
  
  getAvailability: (roomId: number, startDate: string, endDate: string) =>
    apiClient.get(`/api/calendar/availability?roomId=${roomId}&startDate=${startDate}&endDate=${endDate}`),
};
