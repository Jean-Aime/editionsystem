import express from 'express';
import { checkAvailability, getRoomPricingCalendar } from '../controllers/availabilityController';
import { getResortPricingCalendar } from '../controllers/resortPricingController';

const router = express.Router();

// Check room availability with guest count filtering
router.get('/check', checkAvailability);

// Get pricing calendar for a specific room
router.get('/room/:roomId/calendar', getRoomPricingCalendar);

// Get pricing calendar for a resort (highest-priced room)
router.get('/resort/:resortId/calendar', getResortPricingCalendar);

export default router;
