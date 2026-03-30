// Import all services first
import { authService } from './auth.api';
import { resortService } from './resort.api';
import { roomService } from './room.api';
import { pricingService } from './pricing.api';
import { bookingService } from './booking.api';
import { paymentService } from './payment.api';
import { userService } from './user.api';
import { articleService } from './article.api';
import { calendarService } from './calendar.api';
import { uploadService } from './upload.api';
import { dashboardService } from './dashboard.api';
import { experienceService } from './experience.api';
import apiClient from '../../utils/apiClient';

// Re-export all services
export {
  authService,
  resortService,
  roomService,
  pricingService,
  bookingService,
  paymentService,
  userService,
  articleService,
  calendarService,
  uploadService,
  dashboardService,
  experienceService,
};

// Health check
export const healthCheck = () => apiClient.get('/api/health');

// Default export with all services grouped
export default {
  auth: authService,
  resorts: resortService,
  rooms: roomService,
  pricing: pricingService,
  bookings: bookingService,
  payments: paymentService,
  users: userService,
  articles: articleService,
  calendar: calendarService,
  upload: uploadService,
  dashboard: dashboardService,
  experiences: experienceService,
  healthCheck,
};
