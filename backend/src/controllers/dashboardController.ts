import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    // Basic aggregated statistics for the admin dashboard
    const totalPayments = await prisma.payment.aggregate({
      _sum: { amount: true },
      where: { status: 'COMPLETED' }
    });
    
    const revenue = totalPayments._sum.amount ? Number(totalPayments._sum.amount) : 0;

    const activeBookings = await prisma.booking.count({
      where: { status: { in: ['CONFIRMED', 'CHECKED_IN'] } }
    });

    // We can estimate guests currently by calculating sum of adults + children
    const activeBookingList = await prisma.booking.findMany({
      where: { status: { in: ['CONFIRMED', 'CHECKED_IN'] } }
    });
    
    let totalGuests = 0;
    activeBookingList.forEach(b => {
      totalGuests += b.adults + b.children;
    });

    const totalResorts = await prisma.resort.count({
      where: { isActive: true }
    });

    const recentBookings = await prisma.booking.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { firstName: true, lastName: true } },
        resort: { select: { name: true } },
      }
    });

    res.json({
      status: 'success',
      data: {
        stats: {
          revenue,
          activeBookings,
          totalGuests,
          totalResorts
        },
        recentBookings
      }
    });

  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ 
      status: 'error',
      error: 'Failed to fetch dashboard stats' 
    });
  }
};
