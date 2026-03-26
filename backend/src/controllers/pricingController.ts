import { Request, Response } from 'express';
import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';

// Get all pricing rules for a room
export const getRoomPricing = async (req: Request, res: Response): Promise<void> => {
  try {
    const { roomId } = req.params;

    const pricing = await prisma.roomPricing.findMany({
      where: { roomId: String(roomId) },
      orderBy: { startDate: 'asc' },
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
    const { startDate, endDate, price, reason } = req.body;

    const pricing = await prisma.roomPricing.create({
      data: {
        roomId: String(roomId),
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        price: parseFloat(price),
        reason: reason || null,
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
    const { startDate, endDate, price, reason } = req.body;

    const pricing = await prisma.roomPricing.update({
      where: { id: String(id) },
      data: {
        startDate: startDate ? new Date(startDate) : undefined,
        endDate: endDate ? new Date(endDate) : undefined,
        price: price ? parseFloat(price) : undefined,
        reason: reason !== undefined ? reason : undefined,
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

    // Get room base price
    const room = await prisma.room.findUnique({
      where: { id: String(roomId) },
      select: { basePrice: true },
    });

    if (!room) {
      throw new AppError('Room not found', 404);
    }

    // Get all pricing rules for this room
    const pricingRules = await prisma.roomPricing.findMany({
      where: {
        roomId: String(roomId),
        OR: [
          {
            AND: [
              { startDate: { lte: checkOutDate } },
              { endDate: { gte: checkInDate } },
            ],
          },
        ],
      },
      orderBy: { startDate: 'asc' },
    });

    // Calculate price for each night
    const nights: Array<{ date: string; price: number; reason?: string }> = [];
    let totalPrice = 0;
    const currentDate = new Date(checkInDate);

    while (currentDate < checkOutDate) {
      const dateStr = currentDate.toISOString().split('T')[0];
      
      // Find applicable pricing rule for this date
      const applicableRule = pricingRules.find(rule => {
        const ruleStart = new Date(rule.startDate);
        const ruleEnd = new Date(rule.endDate);
        return currentDate >= ruleStart && currentDate <= ruleEnd;
      });

      const nightPrice = applicableRule 
        ? parseFloat(applicableRule.price.toString())
        : parseFloat(room.basePrice.toString());

      nights.push({
        date: dateStr,
        price: nightPrice,
        reason: applicableRule?.reason || undefined,
      });

      totalPrice += nightPrice;
      currentDate.setDate(currentDate.getDate() + 1);
    }

    const numberOfNights = nights.length;
    const averagePrice = totalPrice / numberOfNights;

    res.json({
      status: 'success',
      data: {
        roomId,
        checkIn: checkInDate.toISOString().split('T')[0],
        checkOut: checkOutDate.toISOString().split('T')[0],
        numberOfNights,
        basePrice: parseFloat(room.basePrice.toString()),
        nights,
        subtotal: totalPrice,
        averagePerNight: averagePrice,
        taxes: totalPrice * 0.15, // 15% tax
        total: totalPrice * 1.15,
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
      select: { basePrice: true, name: true },
    });

    if (!room) {
      throw new AppError('Room not found', 404);
    }

    const pricing = await prisma.roomPricing.findMany({
      where: {
        roomId: String(roomId),
        ...(startDate && endDate ? {
          OR: [
            {
              AND: [
                { startDate: { lte: new Date(endDate as string) } },
                { endDate: { gte: new Date(startDate as string) } },
              ],
            },
          ],
        } : {}),
      },
      orderBy: { startDate: 'asc' },
    });

    res.json({
      status: 'success',
      data: {
        room: {
          name: room.name,
          basePrice: room.basePrice,
        },
        pricing,
      },
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to fetch pricing calendar', 500);
  }
};
