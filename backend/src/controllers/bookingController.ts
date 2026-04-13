import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { AuthRequest } from '../middleware/auth';

// Generate unique booking number
const generateBookingNumber = (): string => {
  const prefix = 'BK';
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${prefix}-${timestamp}${random}`;
};

export const checkAvailability = async (req: Request, res: Response): Promise<void> => {
  try {
    const { resortId, checkInDate, checkOutDate, adults, children } = req.query;

    if (!resortId || !checkInDate || !checkOutDate) {
      throw new AppError('Resort ID, check-in and check-out dates are required', 400);
    }

    const checkIn = new Date(checkInDate as string);
    const checkOut = new Date(checkOutDate as string);

    // Get all rooms for the resort
    const allRooms = await prisma.room.findMany({
      where: {
        resortId: resortId as string,
        isActive: true,
        status: { not: 'BLOCKED' },
      },
    });

    // Get booked rooms for the date range
    const bookedRooms = await prisma.bookingRoom.findMany({
      where: {
        booking: {
          resortId: resortId as string,
          status: { in: ['CONFIRMED', 'CHECKED_IN'] },
          OR: [
            {
              checkInDate: { lte: checkOut },
              checkOutDate: { gte: checkIn },
            },
          ],
        },
      },
      select: { roomId: true },
    });

    const bookedRoomIds = bookedRooms.map(br => br.roomId);
    const availableRooms = allRooms.filter(room => !bookedRoomIds.includes(room.id));

    res.json({
      status: 'success',
      data: {
        totalRooms: allRooms.length,
        availableRooms: availableRooms.length,
        rooms: availableRooms,
      },
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to check availability', 500);
  }
};

export const createBooking = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new AppError('Authentication required', 401);
    }

    const {
      resortId,
      roomIds,
      checkInDate,
      checkOutDate,
      adults,
      children,
      specialRequests,
    } = req.body;

    if (!resortId || !roomIds || !checkInDate || !checkOutDate) {
      throw new AppError('Missing required booking information', 400);
    }

    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));

    if (nights <= 0) {
      throw new AppError('Invalid date range', 400);
    }

    // Get resort and rooms
    const resort = await prisma.resort.findUnique({ where: { id: resortId } });
    if (!resort) {
      throw new AppError('Resort not found', 404);
    }

    const rooms = await prisma.room.findMany({
      where: { id: { in: roomIds } },
    });

    if (rooms.length !== roomIds.length) {
      throw new AppError('One or more rooms not found', 404);
    }

    // Calculate pricing
    let subtotal = 0;
    rooms.forEach(room => {
      subtotal += Number(room.basePrice) * nights;
    });

    const taxAmount = subtotal * (Number(resort.taxRate) / 100);
    const totalAmount = subtotal + taxAmount;

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        bookingNumber: generateBookingNumber(),
        userId,
        resortId,
        checkInDate: checkIn,
        checkOutDate: checkOut,
        nights,
        adults: adults || 1,
        children: children || 0,
        subtotal,
        taxAmount,
        totalAmount,
        specialRequests,
        status: 'PENDING',
        rooms: {
          create: rooms.map(room => ({
            roomId: room.id,
            pricePerNight: room.basePrice,
          })),
        },
      },
      include: {
        resort: true,
        rooms: {
          include: { room: true },
        },
      },
    });

    res.status(201).json({
      status: 'success',
      data: { booking },
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to create booking', 500);
  }
};

export const getMyBookings = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;

    const bookings = await prisma.booking.findMany({
      where: { userId },
      include: {
        resort: true,
        rooms: {
          include: { room: true },
        },
        payments: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({
      status: 'success',
      results: bookings.length,
      data: { bookings },
    });
  } catch (error) {
    throw new AppError('Failed to fetch bookings', 500);
  }
};

export const getBookingById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;
    const userRole = req.user?.role;

    const booking = await prisma.booking.findUnique({
      where: { id: String(id) },
      include: {
        resort: true,
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            phone: true,
          },
        },
        rooms: {
          include: { room: true },
        },
        payments: true,
        charges: true,
      },
    });

    if (!booking) {
      throw new AppError('Booking not found', 404);
    }

    // Check authorization
    if (booking.userId !== userId && !['ADMIN', 'SUPER_ADMIN', 'MANAGER'].includes(userRole || '')) {
      throw new AppError('Unauthorized access', 403);
    }

    res.json({
      status: 'success',
      data: { booking },
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to fetch booking', 500);
  }
};

export const updateBookingStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['PENDING', 'CONFIRMED', 'CHECKED_IN', 'CHECKED_OUT', 'CANCELLED', 'NO_SHOW'];
    if (!validStatuses.includes(status)) {
      throw new AppError('Invalid status', 400);
    }

    const updateData: any = { status };

    if (status === 'CONFIRMED') updateData.confirmedAt = new Date();
    if (status === 'CHECKED_IN') updateData.checkedInAt = new Date();
    if (status === 'CHECKED_OUT') updateData.checkedOutAt = new Date();
    if (status === 'CANCELLED') updateData.cancelledAt = new Date();

    const booking = await prisma.booking.update({
      where: { id: String(id) },
      data: updateData,
      include: {
        resort: true,
        rooms: { include: { room: true } },
      },
    });

    res.json({
      status: 'success',
      data: { booking },
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to update booking', 500);
  }
};

export const getAllBookings = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status, resortId, startDate, endDate } = req.query;

    const where: any = {};
    if (status) where.status = String(status);
    if (resortId) where.resortId = String(resortId);
    if (startDate) where.checkInDate = { gte: new Date(startDate as string) };
    if (endDate) where.checkOutDate = { lte: new Date(endDate as string) };

    const bookings = await prisma.booking.findMany({
      where,
      include: {
        resort: { select: { name: true, slug: true } },
        user: {
          select: {
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
          },
        },
        rooms: {
          include: { room: { select: { name: true, type: true } } },
        },
        payments: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({
      status: 'success',
      results: bookings.length,
      data: { bookings },
    });
  } catch (error) {
    throw new AppError('Failed to fetch bookings', 500);
  }
};

export const createGuestBooking = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      // Guest Information
      title,
      firstName,
      lastName,
      email,
      country,
      phoneCountry,
      telephone,
      
      // Booking Information
      roomId,
      resortId,
      checkInDate,
      checkOutDate,
      adults,
      children,
      
      // Pricing
      subtotal,
      taxAmount,
      totalAmount,
      
      // Additional Information
      specialRequests,
      arrivalFlightNumber,
      arrivalDate,
      arrivalTime,
      departureFlightNumber,
      departureDate,
      departureTime,
      newsletter,
      cardLastFour,
      cardHolder,
      cardExpiry,
    } = req.body;

    // Validation
    if (!firstName || !lastName || !email || !roomId || !checkInDate || !checkOutDate) {
      throw new AppError('Missing required booking information', 400);
    }

    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));

    if (nights <= 0) {
      throw new AppError('Invalid date range', 400);
    }

    // Check if user exists, if not create one
    let user = await prisma.user.findUnique({ where: { email } });
    
    if (!user) {
      // Create new guest user with temporary password
      const tempPassword = Math.random().toString(36).slice(-8);
      const hashedPassword = await bcrypt.hash(tempPassword, 10);
      
      user = await prisma.user.create({
        data: {
          email,
          password: hashedPassword,
          firstName,
          lastName,
          phone: `${phoneCountry}-${telephone}`,
          role: 'GUEST',
          guestProfile: {
            create: {
              country,
              nationality: country,
              specialRequests: specialRequests || '',
            },
          },
        },
      });
    }

    // Get room details
    const room = await prisma.room.findUnique({
      where: { id: roomId },
      include: { resort: true },
    });

    if (!room) {
      throw new AppError('Room not found', 404);
    }

    const actualResortId = resortId || room.resortId;

    // Prepare flight info for notes
    let flightInfo = '';
    if (arrivalFlightNumber || departureFlightNumber) {
      flightInfo = `\nFlight Information:\n`;
      if (arrivalFlightNumber) {
        flightInfo += `Arrival: ${arrivalFlightNumber} on ${arrivalDate} at ${arrivalTime}\n`;
      }
      if (departureFlightNumber) {
        flightInfo += `Departure: ${departureFlightNumber} on ${departureDate} at ${departureTime}\n`;
      }
    }

    const cardInfo = cardLastFour
      ? `\nPayment Card:\n  Holder: ${cardHolder}\n  Ending: ****${cardLastFour}\n  Expiry: ${cardExpiry}`
      : '';
    const notes = `Title: ${title}\nCountry: ${country}\nPhone: ${phoneCountry}-${telephone}\nNewsletter: ${newsletter ? 'Yes' : 'No'}${flightInfo}${cardInfo}`;

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        bookingNumber: generateBookingNumber(),
        userId: user.id,
        resortId: actualResortId,
        checkInDate: checkIn,
        checkOutDate: checkOut,
        nights,
        adults: adults || 1,
        children: children || 0,
        subtotal: subtotal || 0,
        taxAmount: taxAmount || 0,
        totalAmount: totalAmount || 0,
        specialRequests,
        notes,
        status: 'PENDING',
        source: 'DIRECT',
        rooms: {
          create: {
            roomId: room.id,
            pricePerNight: room.basePrice,
          },
        },
      },
      include: {
        resort: true,
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            phone: true,
          },
        },
        rooms: {
          include: { room: true },
        },
      },
    });

    res.status(201).json({
      status: 'success',
      data: { booking },
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    console.error('Booking creation error:', error);
    throw new AppError('Failed to create booking', 500);
  }
};

// Public confirmation endpoint — no auth required
export const getBookingConfirmation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const booking = await prisma.booking.findUnique({
      where: { id: String(id) },
      include: {
        resort: { select: { name: true, location: true, slug: true } },
        user: { select: { firstName: true, lastName: true, email: true } },
        rooms: { include: { room: { select: { name: true, type: true } } } },
      },
    });
    if (!booking) {
      throw new AppError('Booking not found', 404);
    }
    res.json({ status: 'success', data: { booking } });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to fetch booking confirmation', 500);
  }
};

export const deleteBooking = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const booking = await prisma.booking.findUnique({ where: { id: String(id) } });
    if (!booking) throw new AppError('Booking not found', 404);

    // Delete related records first to respect foreign key constraints
    await prisma.bookingRoom.deleteMany({ where: { bookingId: String(id) } });
    await prisma.payment.deleteMany({ where: { bookingId: String(id) } });
    await prisma.booking.delete({ where: { id: String(id) } });

    res.json({ status: 'success', message: 'Booking deleted successfully' });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to delete booking', 500);
  }
};
