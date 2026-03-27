import { Request, Response } from 'express';
import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';

/**
 * Get resort-level pricing calendar
 * Returns pricing for the highest-priced room in the resort
 * Used for displaying prices on public calendar
 */
export const getResortPricingCalendar = async (req: Request, res: Response): Promise<void> => {
  try {
    const { resortId } = req.params;
    const { startDate, endDate } = req.query;

    console.log('🏨 Fetching resort pricing calendar:', { resortId, startDate, endDate });

    if (!resortId) {
      res.status(400).json({
        status: 'error',
        message: 'Resort ID is required'
      });
      return;
    }

    if (!startDate || !endDate) {
      res.status(400).json({
        status: 'error',
        message: 'Start date and end date are required'
      });
      return;
    }

    // Get all rooms for this resort
    const rooms = await prisma.room.findMany({
      where: {
        resortId: String(resortId),
        isActive: true
      },
      select: {
        id: true,
        name: true,
        basePrice: true,
        maxAdults: true
      },
      orderBy: {
        basePrice: 'desc'
      }
    });

    if (rooms.length === 0) {
      throw new AppError('No rooms found for this resort', 404);
    }

    // Get the highest-priced room (first one after ordering by basePrice desc)
    const highestPricedRoom = rooms[0];
    console.log('💰 Highest priced room:', highestPricedRoom.name, '$', highestPricedRoom.basePrice);

    // Get pricing data for ALL rooms in this resort (not just highest-priced)
    // This ensures we get admin-set prices even if they were set for all rooms
    const allRoomIds = rooms.map(r => r.id);
    console.log(`🏨 Fetching pricing for ${allRoomIds.length} rooms in resort`);
    console.log(`   Room IDs:`, allRoomIds);
    
    const startDateObj = new Date(startDate as string);
    const endDateObj = new Date(endDate as string);
    console.log(`📅 Date range: ${startDateObj.toISOString()} to ${endDateObj.toISOString()}`);
    
    const pricing = await prisma.roomPricing.findMany({
      where: {
        roomId: {
          in: allRoomIds
        },
        date: {
          gte: startDateObj,
          lte: endDateObj
        }
      },
      orderBy: {
        date: 'asc'
      }
    });

    console.log(`📅 Found ${pricing.length} pricing records for date range`);
    if (pricing.length > 0) {
      console.log(`   First record:`, pricing[0]);
      console.log(`   Last record:`, pricing[pricing.length - 1]);
    } else {
      console.log(`   ⚠️ NO PRICING RECORDS FOUND - will use base prices as fallback`);
    }

    // Build calendar with all dates in range
    const calendar = [];
    const currentDate = new Date(startDate as string);

    while (currentDate <= endDateObj) {
      const dateStr = currentDate.toISOString().split('T')[0];
      
      // Find ALL pricing records for this date (from all rooms)
      const dayPricings = pricing.filter(p => {
        const pricingDate = new Date(p.date).toISOString().split('T')[0];
        return pricingDate === dateStr;
      });

      if (dayPricings.length > 0) {
        // Use the HIGHEST price from all rooms for this date
        const highestSingle = Math.max(...dayPricings.map(p => parseFloat(p.singleOccupancy.toString())));
        const highestDouble = Math.max(...dayPricings.map(p => parseFloat(p.doubleOccupancy.toString())));
        
        // Check if any room is blocked on this date
        const isBlocked = dayPricings.some(p => p.isBlocked);
        const blockReason = dayPricings.find(p => p.isBlocked)?.blockReason;
        
        console.log(`📅 ${dateStr}: Using highest prices - Single: $${highestSingle}, Double: $${highestDouble}`);
        
        calendar.push({
          date: dateStr,
          singleOccupancy: highestSingle,
          doubleOccupancy: highestDouble,
          isAvailable: !isBlocked,
          isBlocked: isBlocked,
          blockReason: blockReason
        });
      } else {
        // Use base price as fallback
        const basePrice = parseFloat(highestPricedRoom.basePrice.toString());
        calendar.push({
          date: dateStr,
          singleOccupancy: basePrice * 0.8, // 80% for single occupancy
          doubleOccupancy: basePrice,
          isAvailable: true,
          isBlocked: false,
          blockReason: null
        });
      }

      currentDate.setDate(currentDate.getDate() + 1);
    }

    res.json({
      status: 'success',
      data: {
        resortId,
        highestPricedRoom: {
          id: highestPricedRoom.id,
          name: highestPricedRoom.name,
          basePrice: parseFloat(highestPricedRoom.basePrice.toString())
        },
        calendar
      }
    });
  } catch (error: any) {
    console.error('❌ Error fetching resort pricing calendar:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to fetch resort pricing calendar',
      details: error.toString()
    });
  }
};
