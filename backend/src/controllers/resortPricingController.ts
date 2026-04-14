import { Request, Response } from 'express';
import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';

/**
 * Set resort-level pricing
 * Sets the same price for all rooms in a resort for a date range
 */
export const setResortPricing = async (req: Request, res: Response): Promise<void> => {
  try {
    const { resortId, startDate, endDate, price } = req.body;

    console.log('💰 Setting resort pricing:', { resortId, startDate, endDate, price });

    if (!resortId || !startDate || !endDate || !price) {
      res.status(400).json({
        status: 'error',
        message: 'Resort ID, start date, end date, and price are required'
      });
      return;
    }

    // Get all active rooms for this resort
    const rooms = await prisma.room.findMany({
      where: {
        resortId: String(resortId),
        isActive: true
      },
      select: {
        id: true,
        name: true
      }
    });

    if (rooms.length === 0) {
      throw new AppError('No active rooms found for this resort', 404);
    }

    console.log(`🏨 Found ${rooms.length} active rooms in resort`);

    // Generate all dates in range — always use UTC midnight to avoid timezone shifts
    const startDateObj = new Date(startDate + 'T00:00:00.000Z');
    const endDateObj = new Date(endDate + 'T00:00:00.000Z');
    const dates: Date[] = [];
    const currentDate = new Date(startDate + 'T00:00:00.000Z');

    while (currentDate <= endDateObj) {
      dates.push(new Date(currentDate));
      currentDate.setUTCDate(currentDate.getUTCDate() + 1);
    }

    console.log(`📅 Setting prices for ${dates.length} days`);

    // Set pricing for each room and each date
    let recordsCreated = 0;
    let recordsUpdated = 0;

    for (const room of rooms) {
      for (const date of dates) {
        // Match on date range (± 1 hour) to handle any stale timezone offsets
        const dateStart = new Date(date.getTime() - 3600 * 1000);
        const dateEnd = new Date(date.getTime() + 3600 * 1000);

        const existing = await prisma.roomPricing.findFirst({
          where: {
            roomId: room.id,
            date: { gte: dateStart, lte: dateEnd }
          }
        });

        if (existing) {
          await prisma.roomPricing.update({
            where: { id: existing.id },
            data: {
              date: date,
              singleOccupancy: price * 0.8,
              doubleOccupancy: price,
              isAvailable: true,
              isBlocked: false
            }
          });
          recordsUpdated++;
        } else {
          await prisma.roomPricing.create({
            data: {
              roomId: room.id,
              date: date,
              singleOccupancy: price * 0.8,
              doubleOccupancy: price,
              isAvailable: true,
              isBlocked: false
            }
          });
          recordsCreated++;
        }
      }
    }

    console.log(`✅ Pricing set: ${recordsCreated} created, ${recordsUpdated} updated`);

    res.json({
      status: 'success',
      message: 'Resort pricing set successfully',
      data: {
        resortId,
        roomsUpdated: rooms.length,
        daysUpdated: dates.length,
        recordsCreated,
        recordsUpdated
      }
    });
  } catch (error: any) {
    console.error('❌ Error setting resort pricing:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to set resort pricing'
    });
  }
};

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
    
    // Always use UTC midnight for consistent date handling across timezones
    const startDateObj = new Date((startDate as string) + 'T00:00:00.000Z');
    const endDateObj = new Date((endDate as string) + 'T23:59:59.999Z');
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
    const currentDate = new Date((startDate as string) + 'T00:00:00.000Z');

    while (currentDate <= endDateObj) {
      const dateStr = currentDate.toISOString().split('T')[0];
      
      // Find ALL pricing records for this date — normalize to UTC date string
      const dayPricings = pricing.filter(p => {
        const d = new Date(p.date);
        // Round to nearest UTC day: if time is >= 12:00 UTC treat as next day
        const normalized = d.getUTCHours() >= 12
          ? new Date(d.getTime() + 12 * 3600 * 1000)
          : d;
        const pricingDate = normalized.toISOString().split('T')[0];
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

      currentDate.setUTCDate(currentDate.getUTCDate() + 1);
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
