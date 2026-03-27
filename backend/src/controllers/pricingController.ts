import { Request, Response } from 'express';
import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';

// Get all pricing rules for a room
export const getRoomPricing = async (req: Request, res: Response): Promise<void> => {
  try {
    const { roomId } = req.params;

    const pricing = await prisma.roomPricing.findMany({
      where: { roomId: String(roomId) },
      orderBy: { date: 'asc' },
    });

    res.json({
      status: 'success',
      data: { pricing },
    });
  } catch (error) {
    throw new AppError('Failed to fetch room pricing', 500);
  }
};

// Create pricing rule
export const createPricing = async (req: Request, res: Response): Promise<void> => {
  try {
    const { roomId } = req.params;
    const { date, singleOccupancy, doubleOccupancy, isAvailable, isBlocked, blockReason } = req.body;

    const pricing = await prisma.roomPricing.create({
      data: {
        roomId: String(roomId),
        date: new Date(date),
        singleOccupancy: parseFloat(singleOccupancy),
        doubleOccupancy: parseFloat(doubleOccupancy),
        isAvailable: isAvailable !== undefined ? isAvailable : true,
        isBlocked: isBlocked !== undefined ? isBlocked : false,
        blockReason: blockReason || null,
      },
    });

    res.status(201).json({
      status: 'success',
      data: { pricing },
    });
  } catch (error) {
    throw new AppError('Failed to create pricing rule', 500);
  }
};

// Update pricing rule
export const updatePricing = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { date, singleOccupancy, doubleOccupancy, isAvailable, isBlocked, blockReason } = req.body;

    const pricing = await prisma.roomPricing.update({
      where: { id: String(id) },
      data: {
        date: date ? new Date(date) : undefined,
        singleOccupancy: singleOccupancy ? parseFloat(singleOccupancy) : undefined,
        doubleOccupancy: doubleOccupancy ? parseFloat(doubleOccupancy) : undefined,
        isAvailable: isAvailable !== undefined ? isAvailable : undefined,
        isBlocked: isBlocked !== undefined ? isBlocked : undefined,
        blockReason: blockReason !== undefined ? blockReason : undefined,
      },
    });

    res.json({
      status: 'success',
      data: { pricing },
    });
  } catch (error) {
    throw new AppError('Failed to update pricing rule', 500);
  }
};

// Delete pricing rule
export const deletePricing = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    await prisma.roomPricing.delete({
      where: { id: String(id) },
    });

    res.json({
      status: 'success',
      message: 'Pricing rule deleted successfully',
    });
  } catch (error) {
    throw new AppError('Failed to delete pricing rule', 500);
  }
};

// Calculate price for date range
export const calculatePrice = async (req: Request, res: Response): Promise<void> => {
  try {
    const { roomId } = req.params;
    const { checkIn, checkOut } = req.query;

    if (!checkIn || !checkOut) {
      throw new AppError('Check-in and check-out dates are required', 400);
    }

    const checkInDate = new Date(checkIn as string);
    const checkOutDate = new Date(checkOut as string);

    // Get room base prices
    const room = await prisma.room.findUnique({
      where: { id: String(roomId) },
      select: { basePrice: true, singleOccupancyPrice: true },
    });

    if (!room) {
      throw new AppError('Room not found', 404);
    }

    // Get all pricing for date range
    const pricingRules = await prisma.roomPricing.findMany({
      where: {
        roomId: String(roomId),
        date: {
          gte: checkInDate,
          lt: checkOutDate,
        },
      },
      orderBy: { date: 'asc' },
    });

    // Calculate price for each night (default to double occupancy)
    const nights: Array<{ date: string; singlePrice: number; doublePrice: number; isAvailable: boolean }> = [];
    let totalDoublePrice = 0;
    let totalSinglePrice = 0;
    const currentDate = new Date(checkInDate);

    while (currentDate < checkOutDate) {
      const dateStr = currentDate.toISOString().split('T')[0];
      
      // Find pricing for this specific date
      const dayPricing = pricingRules.find(rule => {
        const ruleDate = new Date(rule.date).toISOString().split('T')[0];
        return ruleDate === dateStr;
      });

      const doublePrice = dayPricing && dayPricing.isAvailable
        ? parseFloat(dayPricing.doubleOccupancy.toString())
        : parseFloat(room.basePrice.toString());

      const singlePrice = dayPricing && dayPricing.isAvailable
        ? parseFloat(dayPricing.singleOccupancy.toString())
        : (room.singleOccupancyPrice ? parseFloat(room.singleOccupancyPrice.toString()) : doublePrice * 0.8);

      nights.push({
        date: dateStr,
        singlePrice,
        doublePrice,
        isAvailable: dayPricing ? dayPricing.isAvailable : true,
      });

      totalDoublePrice += doublePrice;
      totalSinglePrice += singlePrice;
      currentDate.setDate(currentDate.getDate() + 1);
    }

    const numberOfNights = nights.length;
    const averageDoublePrice = totalDoublePrice / numberOfNights;
    const averageSinglePrice = totalSinglePrice / numberOfNights;

    res.json({
      status: 'success',
      data: {
        roomId,
        checkIn: checkInDate.toISOString().split('T')[0],
        checkOut: checkOutDate.toISOString().split('T')[0],
        numberOfNights,
        basePrice: parseFloat(room.basePrice.toString()),
        singleOccupancyPrice: room.singleOccupancyPrice ? parseFloat(room.singleOccupancyPrice.toString()) : null,
        nights,
        doubleOccupancy: {
          subtotal: totalDoublePrice,
          averagePerNight: averageDoublePrice,
          taxes: totalDoublePrice * 0.15,
          total: totalDoublePrice * 1.15,
        },
        singleOccupancy: {
          subtotal: totalSinglePrice,
          averagePerNight: averageSinglePrice,
          taxes: totalSinglePrice * 0.15,
          total: totalSinglePrice * 1.15,
        },
      },
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to calculate price', 500);
  }
};

// Get pricing calendar for a room (for admin view)
export const getPricingCalendar = async (req: Request, res: Response): Promise<void> => {
  try {
    const { roomId } = req.params;
    const { startDate, endDate } = req.query;

    const room = await prisma.room.findUnique({
      where: { id: String(roomId) },
      select: { basePrice: true, singleOccupancyPrice: true, name: true },
    });

    if (!room) {
      throw new AppError('Room not found', 404);
    }

    const pricing = await prisma.roomPricing.findMany({
      where: {
        roomId: String(roomId),
        ...(startDate && endDate ? {
          date: {
            gte: new Date(startDate as string),
            lte: new Date(endDate as string),
          },
        } : {}),
      },
      orderBy: { date: 'asc' },
    });

    res.json({
      status: 'success',
      data: {
        room: {
          name: room.name,
          basePrice: room.basePrice,
          singleOccupancyPrice: room.singleOccupancyPrice,
        },
        pricing,
      },
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to fetch pricing calendar', 500);
  }
};
