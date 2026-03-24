import apiClient from '../utils/apiClient';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Auth Services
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

// Upload Services
export const uploadService = {
  uploadImage: async (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/api/upload/image`, {
      method: 'POST',
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error('Failed to upload image');
    }
    
    return response.json();
  },
  
  uploadMultipleImages: async (files: File[]) => {
    const formData = new FormData();
    files.forEach(file => formData.append('images', file));
    
    const token = localStorage.getItem('token');
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/upload/images`, {
        method: 'POST',
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: formData,
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Upload failed' }));
        console.error('Upload error response:', errorData);
        throw new Error(errorData.message || 'Failed to upload images');
      }
      
      return response.json();
    } catch (error: any) {
      console.error('Upload fetch error:', error);
      throw new Error(error.message || 'Failed to upload images');
    }
  },
};

// Resort Services
export const resortService = {
  getAll: () =>
    apiClient.get('/api/resorts'),
  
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

// Booking Services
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
};

// Payment Services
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

// User Services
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

// Article Services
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

// Room Services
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

// Calendar Services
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

// Health Check
export const healthCheck = () =>
  apiClient.get('/api/health');

// Dashboard Services
export const dashboardService = {
  getStats: () => apiClient.get('/api/dashboard/stats'),
};

// Legacy API object for backward compatibility
export const api = {
  login: authService.login,
  register: authService.register,
  getProfile: authService.getProfile,
  updateProfile: authService.updateProfile,
  
  // Resorts
  getResorts: resortService.getAll,
  getResortBySlug: resortService.getBySlug,
  getResortRooms: resortService.getRooms,
  createResort: resortService.create,
  updateResort: resortService.update,
  deleteResort: resortService.delete,
  
  // Bookings
  checkAvailability: bookingService.checkAvailability,
  createBooking: bookingService.create,
  getMyBookings: bookingService.getMyBookings,
  getBookingById: bookingService.getById,
  getAllBookings: bookingService.getAllBookings,
  updateBookingStatus: bookingService.updateStatus,
  
  // Payments
  createPaymentIntent: paymentService.createIntent,
  confirmPayment: paymentService.confirm,
  getPaymentByBooking: paymentService.getByBooking,
  getAllPayments: paymentService.getAll,
  refundPayment: paymentService.refund,
  
  // Users
  getAllUsers: userService.getAll,
  getUserById: userService.getById,
  createUser: userService.create,
  updateUser: userService.update,
  deleteUser: userService.delete,
  
  // Articles
  getAllArticles: articleService.getAll,
  getArticleBySlug: articleService.getBySlug,
  createArticle: articleService.create,
  updateArticle: articleService.update,
  deleteArticle: articleService.delete,
  
  // Calendar
  blockDates: calendarService.blockDates,
  getBlockedDates: calendarService.getBlockedDates,
  deleteBlock: calendarService.deleteBlock,
  setPriceOverride: calendarService.setPriceOverride,
  getPriceOverrides: calendarService.getPriceOverrides,
  deletePriceOverride: calendarService.deletePriceOverride,
  getAvailability: calendarService.getAvailability,
  
  // Dashboard
  getDashboardStats: dashboardService.getStats,
};

// Export all services
export default {
  auth: authService,
  resorts: resortService,
  bookings: bookingService,
  payments: paymentService,
  users: userService,
  articles: articleService,
  calendar: calendarService,
  dashboard: dashboardService,
  healthCheck,
};
