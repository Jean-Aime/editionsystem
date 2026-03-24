import { Request, Response } from 'express';
import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';

export const getAllResorts = async (req: Request, res: Response): Promise<void> => {
  try {
    const { region, country, category, isActive = 'true' } = req.query;

    const where: any = {};
    if (region) where.region = region;
    if (country) where.country = country;
    if (category) where.category = category;
    if (isActive) where.isActive = isActive === 'true';

    const resorts = await prisma.resort.findMany({
      where,
      include: {
        rooms: {
          where: { isActive: true },
          select: {
            id: true,
            name: true,
            type: true,
            basePrice: true,
            status: true,
          },
        },
        dining: { where: { isActive: true } },
        experiences: { where: { isActive: true } },
      },
      orderBy: { name: 'asc' },
    });

    res.json({
      status: 'success',
      results: resorts.length,
      data: { resorts },
    });
  } catch (error) {
    throw new AppError('Failed to fetch resorts', 500);
  }
};

export const getResortBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;

    const resort = await prisma.resort.findUnique({
      where: { slug: String(slug) },
      include: {
        rooms: {
          where: { isActive: true },
        },
        dining: { where: { isActive: true } },
        experiences: { where: { isActive: true } },
        reviews: {
          where: { isPublished: true },
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });

    if (!resort) {
      throw new AppError('Resort not found', 404);
    }

    res.json({
      status: 'success',
      data: { resort },
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to fetch resort', 500);
  }
};

export const createResort = async (req: Request, res: Response): Promise<void> => {
  try {
    const { totalRooms, ...resortData } = req.body; // Remove totalRooms field

    const resort = await prisma.resort.create({
      data: resortData,
    });

    res.status(201).json({
      status: 'success',
      data: { resort },
    });
  } catch (error) {
    throw new AppError('Failed to create resort', 500);
  }
};

export const updateResort = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { totalRooms, ...updateData } = req.body; // Remove totalRooms field

    const resort = await prisma.resort.update({
      where: { id: String(id) },
      data: updateData,
    });

    res.json({
      status: 'success',
      data: { resort },
    });
  } catch (error) {
    throw new AppError('Failed to update resort', 500);
  }
};

export const deleteResort = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    await prisma.resort.update({
      where: { id: String(id) },
      data: { isActive: false },
    });

    res.status(204).send();
  } catch (error) {
    throw new AppError('Failed to delete resort', 500);
  }
};
