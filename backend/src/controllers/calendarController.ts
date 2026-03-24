import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Block dates for a room
export const blockDates = async (req: Request, res: Response) => {
  try {
    const { roomId, startDate, endDate, reason, type } = req.body;

    const start = new Date(startDate);
    const end = new Date(endDate);
    const blocks = [];

    // Create entries for all dates in range
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      blocks.push({
        roomId: String(roomId),
        date: new Date(d),
        isAvailable: false,
        reason: reason || 'Blocked by admin',
        blockType: type || 'BLOCKED'
      });
    }

    await prisma.roomAvailability.createMany({
      data: blocks,
      skipDuplicates: true
    });

    res.json({ 
      status: 'success',
      message: 'Dates blocked successfully',
      data: { blockedDates: blocks.length }
    });
  } catch (error) {
    console.error('Error blocking dates:', error);
    res.status(500).json({ 
      status: 'error',
      error: 'Failed to block dates' 
    });
  }
};

// Get blocked dates for a room
export const getBlockedDates = async (req: Request, res: Response) => {
  try {
    const { roomId } = req.params;
    console.log('🔍 getBlockedDates called with roomId:', roomId);

    const blocks = await prisma.roomAvailability.findMany({
      where: {
        roomId: String(roomId),
        isAvailable: false
      },
      orderBy: {
        date: 'asc'
      }
    });

    console.log('📊 Found blocks:', blocks.length);

    // Group consecutive dates
    const grouped: any[] = [];
    let current: any = null;

    blocks.forEach(block => {
      if (!current) {
        current = {
          id: block.id,
          roomId: block.roomId,
          startDate: block.date,
          endDate: block.date,
          reason: block.reason,
          type: block.blockType
        };
      } else {
        const prevDate = new Date(current.endDate);
        const currDate = new Date(block.date);
        const diffDays = Math.floor((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));

        if (diffDays === 1 && current.reason === block.reason) {
          current.endDate = block.date;
        } else {
          grouped.push(current);
          current = {
            id: block.id,
            roomId: block.roomId,
            startDate: block.date,
            endDate: block.date,
            reason: block.reason,
            type: block.blockType
          };
        }
      }
    });

    if (current) grouped.push(current);

    console.log('✅ Returning grouped blocks:', grouped.length);

    res.json({
      status: 'success',
      data: grouped
    });
  } catch (error) {
    console.error('❌ Error fetching blocked dates:', error);
    res.status(500).json({ 
      status: 'error',
      error: 'Failed to fetch blocked dates' 
    });
  }
};

// Delete date block
export const deleteBlock = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const blockId = Array.isArray(id) ? id[0] : id;

    await prisma.roomAvailability.deleteMany({
      where: { id: parseInt(blockId) }
    });

    res.json({ 
      status: 'success',
      message: 'Block removed successfully' 
    });
  } catch (error) {
    console.error('Error deleting block:', error);
    res.status(500).json({ 
      status: 'error',
      error: 'Failed to delete block' 
    });
  }
};

// Set price override
export const setPriceOverride = async (req: Request, res: Response) => {
  try {
    const { roomId, startDate, endDate, price } = req.body;

    const start = new Date(startDate);
    const end = new Date(endDate);
    const overrides = [];

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      overrides.push({
        roomId: String(roomId),
        date: new Date(d),
        price: parseFloat(price)
      });
    }

    await prisma.roomPricing.createMany({
      data: overrides,
      skipDuplicates: true
    });

    res.json({ 
      status: 'success',
      message: 'Price override set successfully',
      data: { pricesSet: overrides.length }
    });
  } catch (error) {
    console.error('Error setting price:', error);
    res.status(500).json({ 
      status: 'error',
      error: 'Failed to set price override' 
    });
  }
};

// Get price overrides for a room
export const getPriceOverrides = async (req: Request, res: Response) => {
  try {
    const { roomId } = req.params;
    console.log('🔍 getPriceOverrides called with roomId:', roomId);

    const prices = await prisma.roomPricing.findMany({
      where: {
        roomId: String(roomId)
      },
      orderBy: {
        date: 'asc'
      }
    });

    console.log('📊 Found prices:', prices.length);

    // Group consecutive dates with same price
    const grouped: any[] = [];
    let current: any = null;

    prices.forEach(price => {
      if (!current) {
        current = {
          id: price.id,
          roomId: price.roomId,
          startDate: price.date,
          endDate: price.date,
          price: price.price
        };
      } else {
        const prevDate = new Date(current.endDate);
        const currDate = new Date(price.date);
        const diffDays = Math.floor((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));

        if (diffDays === 1 && current.price === price.price) {
          current.endDate = price.date;
        } else {
          grouped.push(current);
          current = {
            id: price.id,
            roomId: price.roomId,
            startDate: price.date,
            endDate: price.date,
            price: price.price
          };
        }
      }
    });

    if (current) grouped.push(current);

    console.log('✅ Returning grouped prices:', grouped.length);

    res.json({
      status: 'success',
      data: grouped
    });
  } catch (error) {
    console.error('❌ Error fetching price overrides:', error);
    res.status(500).json({ 
      status: 'error',
      error: 'Failed to fetch price overrides' 
    });
  }
};

// Delete price override
export const deletePriceOverride = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const priceId = Array.isArray(id) ? id[0] : id;

    await prisma.roomPricing.deleteMany({
      where: { id: parseInt(priceId) }
    });

    res.json({ 
      status: 'success',
      message: 'Price override removed successfully' 
    });
  } catch (error) {
    console.error('Error deleting price override:', error);
    res.status(500).json({ 
      status: 'error',
      error: 'Failed to delete price override' 
    });
  }
};

// Get room availability for date range (PUBLIC - for users)
export const getRoomAvailability = async (req: Request, res: Response) => {
  try {
    const { roomId, startDate, endDate } = req.query;

    if (!roomId || !startDate || !endDate) {
      return res.status(400).json({
        status: 'error',
        error: 'roomId, startDate, and endDate are required'
      });
    }

    // Get blocked dates
    const availability = await prisma.roomAvailability.findMany({
      where: {
        roomId: String(roomId),
        date: {
          gte: new Date(startDate as string),
          lte: new Date(endDate as string)
        }
      }
    });

    // Get custom pricing
    const pricing = await prisma.roomPricing.findMany({
      where: {
        roomId: String(roomId),
        date: {
          gte: new Date(startDate as string),
          lte: new Date(endDate as string)
        }
      }
    });

    // Get base room price
    const room = await prisma.room.findUnique({
      where: { id: String(roomId) },
      select: { basePrice: true }
    });

    res.json({
      status: 'success',
      data: {
        availability,
        pricing,
        basePrice: room?.basePrice || 0
      }
    });
  } catch (error) {
    console.error('Error fetching availability:', error);
    res.status(500).json({ 
      status: 'error',
      error: 'Failed to fetch availability' 
    });
  }
};
