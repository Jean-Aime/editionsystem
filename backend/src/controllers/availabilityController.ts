import { Request, Response } from 'express';
import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';

/**
 * Check room availability with guest count filtering
 * Returns available rooms with pricing based on occupancy (1 or 2 guests)
 */
export const checkAvailability = async (req: Request, res: Response): Promise<void> => {
  try {
    console.log('🔍 checkAvailability called with query:', req.query);
    const { resortId, checkIn, checkOut, guests } = req.query;

    if (!resortId || !checkIn || !checkOut || !guests) {
      console.error('❌ Missing required parameters:', { resortId, checkIn, checkOut, guests });
      throw new AppError('resortId, checkIn, checkOut, and guests are required', 400);
    }

    const guestCount = parseInt(guests as string);
    const checkInDate = new Date(checkIn as string);
    const checkOutDate = new Date(checkOut as string);
    
    console.log('📋 Parsed parameters:', { resortId, guestCount, checkInDate, checkOutDate });

    // Validate dates
    if (checkInDate >= checkOutDate) {
      throw new AppError('Check-out date must be after check-in date', 400);
    }

    // Room filtering logic:
    // - For 1 adult: Show ONLY 2-person rooms (maxAdults = 2) with single occupancy price
    // - For 2+ adults: Show exact match (maxAdults = guestCount) with base price
    const roomFilter = guestCount === 1 
      ? 2  // 1 adult: show only 2-person rooms
      : guestCount;  // 2+ adults: exact match
    
    console.log('👥 Filtering rooms:', guestCount === 1 
      ? `maxAdults = 2 (show only 2-person rooms for single occupancy)` 
      : `maxAdults = ${guestCount} (exact match)`);

    // Get all rooms for this resort that can accommodate the guest count
    const rooms = await prisma.room.findMany({
      where: {
        resortId: String(resortId),
        isActive: true,
        maxAdults: roomFilter
      },
      include: {
        pricing: {
          where: {
            date: {
              gte: checkInDate,
              lt: checkOutDate
            }
          },
          orderBy: {
            date: 'asc'
          }
        }
      }
    });

    console.log(`🏨 Found ${rooms.length} rooms for resort ${resortId} that can accommodate ${guestCount} guests`);
    
    // Log room data from database
    if (rooms.length > 0) {
      console.log(`🔍 Rooms found with their maxAdults:`);
      rooms.forEach(room => {
        console.log(`  - ${room.name}: maxAdults=${room.maxAdults} (${room.maxAdults >= guestCount ? '✅ PASS' : '❌ FAIL'})`);
      });
    }

    // Calculate availability and pricing for each room
    const availableRooms = [];
    const numberOfNights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
    
    console.log(`📅 Number of nights: ${numberOfNights}`);

    for (const room of rooms) {
      // Check if room is available for all dates in range
      let isAvailable = true;
      let totalPrice = 0;
      const nights = [];
      const currentDate = new Date(checkInDate);

      while (currentDate < checkOutDate) {
        const dateStr = currentDate.toISOString().split('T')[0];
        
        // Find pricing for this specific date
        const dayPricing = room.pricing.find(p => {
          const pricingDate = new Date(p.date).toISOString().split('T')[0];
          return pricingDate === dateStr;
        });

        // If date is blocked or unavailable, skip this room
        if (dayPricing && (!dayPricing.isAvailable || dayPricing.isBlocked)) {
          isAvailable = false;
          break;
        }

        // Calculate price based on guest count
        let nightPrice: number;
        if (guestCount === 1) {
          if (dayPricing) {
            nightPrice = parseFloat(dayPricing.singleOccupancy.toString());
            console.log(`  ${dateStr}: Using calendar single occupancy: $${nightPrice}`);
          } else if (room.singleOccupancyPrice) {
            nightPrice = parseFloat(room.singleOccupancyPrice.toString());
            console.log(`  ${dateStr}: Using room single occupancy: $${nightPrice}`);
          } else {
            nightPrice = parseFloat(room.basePrice.toString()) * 0.8;
            console.log(`  ${dateStr}: Using 80% of base price: $${nightPrice}`);
          }
        } else {
          if (dayPricing) {
            nightPrice = parseFloat(dayPricing.doubleOccupancy.toString());
            console.log(`  ${dateStr}: Using calendar double occupancy: $${nightPrice}`);
          } else {
            nightPrice = parseFloat(room.basePrice.toString());
            console.log(`  ${dateStr}: Using room base price: $${nightPrice}`);
          }
        }

        nights.push({
          date: dateStr,
          price: nightPrice
        });

        totalPrice += nightPrice;
        currentDate.setDate(currentDate.getDate() + 1);
      }

      // Check if room is already booked for these dates
      const existingBookings = await prisma.booking.findMany({
        where: {
          rooms: {
            some: {
              roomId: room.id
            }
          },
          status: {
            in: ['CONFIRMED', 'CHECKED_IN']
          },
          OR: [
            {
              AND: [
                { checkInDate: { lte: checkOutDate } },
                { checkOutDate: { gte: checkInDate } }
              ]
            }
          ]
        }
      });

      if (existingBookings.length > 0) {
        isAvailable = false;
      }

      // Add room to available list if it passes all checks
      if (isAvailable) {
        const averagePerNight = totalPrice / numberOfNights;
        const taxes = totalPrice * 0.15; // 15% tax
        const total = totalPrice + taxes;

        console.log(`💰 Room ${room.name} pricing:`, {
          basePrice: room.basePrice,
          totalPrice,
          numberOfNights,
          averagePerNight,
          taxes,
          total
        });

        console.log(`📸 Room ${room.name} image data:`, {
          image: room.image,
          gallery: room.gallery,
          hasImage: !!room.image,
          hasGallery: !!room.gallery
        });

        availableRooms.push({
          id: room.id,
          roomNumber: room.roomNumber,
          name: room.name,
          type: room.type,
          size: room.size,
          description: room.description,
          image: room.image,
          gallery: room.gallery,
          floorPlanUrl: room.floorPlanUrl,
          maxAdults: room.maxAdults,
          maxChildren: room.maxChildren,
          maxOccupancy: room.maxOccupancy,
          features: room.features,
          bedType: room.bedType,
          viewType: room.viewType,
          floor: room.floor,
          basePrice: parseFloat(room.basePrice.toString()),
          singleOccupancyPrice: room.singleOccupancyPrice ? parseFloat(room.singleOccupancyPrice.toString()) : null,
          pricing: {
            nights,
            numberOfNights,
            subtotal: totalPrice,
            averagePerNight,
            taxes,
            total,
            pricePerNight: averagePerNight
          }
        });
      }
    }

    console.log(`✅ Returning ${availableRooms.length} available rooms`);
    
    res.json({
      status: 'success',
      data: {
        checkIn: checkInDate.toISOString().split('T')[0],
        checkOut: checkOutDate.toISOString().split('T')[0],
        guests: guestCount,
        numberOfNights,
        availableRooms,
        totalRoomsFound: availableRooms.length
      }
    });

  } catch (error) {
    if (error instanceof AppError) throw error;
    console.error('Error checking availability:', error);
    throw new AppError('Failed to check availability', 500);
  }
};

/**
 * Get pricing calendar for a specific room
 * Shows prices for single and double occupancy
 */
export const getRoomPricingCalendar = async (req: Request, res: Response): Promise<void> => {
  try {
    const { roomId } = req.params;
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      throw new AppError('startDate and endDate are required', 400);
    }

    const room = await prisma.room.findUnique({
      where: { id: String(roomId) },
      select: {
        id: true,
        name: true,
        basePrice: true,
        singleOccupancyPrice: true
      }
    });

    if (!room) {
      throw new AppError('Room not found', 404);
    }

    // Get pricing for date range
    const pricing = await prisma.roomPricing.findMany({
      where: {
        roomId: String(roomId),
        date: {
          gte: new Date(startDate as string),
          lte: new Date(endDate as string)
        }
      },
      orderBy: {
        date: 'asc'
      }
    });

    // Build calendar with all dates in range
    const calendar = [];
    const currentDate = new Date(startDate as string);
    const end = new Date(endDate as string);

    while (currentDate <= end) {
      const dateStr = currentDate.toISOString().split('T')[0];
      
      const dayPricing = pricing.find(p => {
        const pricingDate = new Date(p.date).toISOString().split('T')[0];
        return pricingDate === dateStr;
      });

      calendar.push({
        date: dateStr,
        singleOccupancy: dayPricing 
          ? parseFloat(dayPricing.singleOccupancy.toString())
          : (room.singleOccupancyPrice ? parseFloat(room.singleOccupancyPrice.toString()) : parseFloat(room.basePrice.toString()) * 0.8),
        doubleOccupancy: dayPricing 
          ? parseFloat(dayPricing.doubleOccupancy.toString())
          : parseFloat(room.basePrice.toString()),
        isAvailable: dayPricing ? dayPricing.isAvailable : true,
        isBlocked: dayPricing ? dayPricing.isBlocked : false,
        blockReason: dayPricing?.blockReason || null
      });

      currentDate.setDate(currentDate.getDate() + 1);
    }

    res.json({
      status: 'success',
      data: {
        room: {
          id: room.id,
          name: room.name,
          basePrice: parseFloat(room.basePrice.toString()),
          singleOccupancyPrice: room.singleOccupancyPrice ? parseFloat(room.singleOccupancyPrice.toString()) : null
        },
        calendar
      }
    });

  } catch (error) {
    if (error instanceof AppError) throw error;
    console.error('Error fetching pricing calendar:', error);
    throw new AppError('Failed to fetch pricing calendar', 500);
  }
};
