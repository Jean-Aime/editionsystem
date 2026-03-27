import { Request, Response } from 'express';
import prisma from '../config/database';

/**
 * NEW APPROACH: Set pricing directly for a resort (not per room)
 * Admin sets one price per date for the entire resort
 */
export const setResortPrice = async (req: Request, res: Response): Promise<void> => {
  try {
    const { resortId, startDate, endDate, price } = req.body;

    console.log('💰 Setting resort price:', { resortId, startDate, endDate, price });

    if (!resortId || !startDate || !endDate || !price) {
      res.status(400).json({
        status: 'error',
        message: 'resortId, startDate, endDate, and price are required'
      });
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const priceRecords = [];

    // Create price record for each date in range
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      priceRecords.push({
        resortId: String(resortId),
        date: new Date(d),
        price: parseFloat(price),
        isAvailable: true,
        isBlocked: false
      });
    }

    console.log(`📅 Creating ${priceRecords.length} price records...`);

    // Use upsert to update existing or create new
    for (const record of priceRecords) {
      await prisma.resortPricing.upsert({
        where: {
          resortId_date: {
            resortId: record.resortId,
            date: record.date
          }
        },
        update: {
          price: record.price,
          isAvailable: record.isAvailable,
          isBlocked: record.isBlocked
        },
        create: record
      });
    }

    console.log(`✅ Successfully set prices for ${priceRecords.length} days`);

    res.json({
      status: 'success',
      message: `Prices set for ${priceRecords.length} days`,
      data: { daysUpdated: priceRecords.length }
    });
  } catch (error: any) {
    console.error('❌ Error setting resort price:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to set resort price',
      details: error.toString()
    });
  }
};

/**
 * Get resort pricing calendar
 * Returns prices set directly for the resort
 */
export const getResortPriceCalendar = async (req: Request, res: Response): Promise<void> => {
  try {
    const { resortId } = req.params;
    const { startDate, endDate } = req.query;

    console.log('📅 Fetching resort price calendar:', { resortId, startDate, endDate });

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

    const startDateObj = new Date(startDate as string);
    const endDateObj = new Date(endDate as string);

    // Get resort info
    const resort = await prisma.resort.findUnique({
      where: { id: String(resortId) },
      select: { id: true, name: true }
    });

    if (!resort) {
      res.status(404).json({
        status: 'error',
        message: 'Resort not found'
      });
      return;
    }

    // Get pricing data
    const pricing = await prisma.resortPricing.findMany({
      where: {
        resortId: String(resortId),
        date: {
          gte: startDateObj,
          lte: endDateObj
        }
      },
      orderBy: {
        date: 'asc'
      }
    });

    console.log(`✅ Found ${pricing.length} pricing records`);

    // Build calendar with all dates
    const calendar = [];
    const currentDate = new Date(startDateObj);

    while (currentDate <= endDateObj) {
      const dateStr = currentDate.toISOString().split('T')[0];
      
      const dayPricing = pricing.find(p => {
        const pricingDate = new Date(p.date).toISOString().split('T')[0];
        return pricingDate === dateStr;
      });

      calendar.push({
        date: dateStr,
        price: dayPricing ? parseFloat(dayPricing.price.toString()) : null,
        isAvailable: dayPricing ? dayPricing.isAvailable : true,
        isBlocked: dayPricing ? dayPricing.isBlocked : false,
        blockReason: dayPricing?.blockReason || null
      });

      currentDate.setDate(currentDate.getDate() + 1);
    }

    res.json({
      status: 'success',
      data: {
        resort: {
          id: resort.id,
          name: resort.name
        },
        calendar
      }
    });
  } catch (error: any) {
    console.error('❌ Error fetching resort price calendar:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to fetch resort price calendar',
      details: error.toString()
    });
  }
};

/**
 * Get all resort prices (for admin view)
 */
export const getAllResortPrices = async (req: Request, res: Response): Promise<void> => {
  try {
    const { resortId } = req.params;

    const prices = await prisma.resortPricing.findMany({
      where: {
        resortId: String(resortId)
      },
      orderBy: {
        date: 'asc'
      }
    });

    res.json({
      status: 'success',
      data: { prices }
    });
  } catch (error: any) {
    console.error('❌ Error fetching resort prices:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to fetch resort prices'
    });
  }
};
