/**
 * CENTRALIZED API EXPORTS
 * 
 * All API services are organized in individual files under src/services/api/
 * 
 * Structure:
 * - src/services/api/auth.api.ts       - Authentication
 * - src/services/api/resort.api.ts     - Resorts
 * - src/services/api/room.api.ts       - Rooms
 * - src/services/api/pricing.api.ts    - Dynamic Pricing
 * - src/services/api/booking.api.ts    - Bookings
 * - src/services/api/payment.api.ts    - Payments
 * - src/services/api/user.api.ts       - Users
 * - src/services/api/article.api.ts    - Articles
 * - src/services/api/calendar.api.ts   - Calendar
 * - src/services/api/upload.api.ts     - File Uploads
 * - src/services/api/dashboard.api.ts  - Dashboard
 * 
 * Usage:
 * import { authService } from '../services/api';
 * import { resortService } from '../services/api';
 */

// Re-export all services from individual API files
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
  healthCheck,
} from './api/index';
