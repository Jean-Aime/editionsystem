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
        experiences: { where: { isActive: true }, orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }] },
      },
      orderBy: { name: 'asc' },
    });

    // Log first resort to verify totalRooms is included
    if (resorts.length > 0) {
      console.log('📊 Sample resort data:', {
        id: resorts[0].id,
        name: resorts[0].name,
        totalRooms: resorts[0].totalRooms,
        roomsCount: resorts[0].rooms?.length
      });
    }

    // Prevent caching to ensure fresh data
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');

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
    const slugStr = String(slug);

    // Check if it's a UUID (ID) or a slug
    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(slugStr);

    const resort = await prisma.resort.findUnique({
      where: isUUID ? { id: slugStr } : { slug: slugStr },
      include: {
        rooms: {
          where: { isActive: true },
        },
        dining: { where: { isActive: true } },
        experiences: { where: { isActive: true }, orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }] },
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
      res.status(404).json({
        status: 'error',
        message: 'Resort not found',
      });
      return;
    }

    res.json({
      status: 'success',
      data: { resort },
    });
  } catch (error) {
    console.error('Error fetching resort:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch resort',
    });
  }
};

export const createResort = async (req: Request, res: Response): Promise<void> => {
  try {
    const resortData = req.body;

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
    const updateData = req.body;

    console.log('📝 Updating resort ID:', id);
    console.log('📦 Update data keys:', Object.keys(updateData));

    const resort = await prisma.resort.update({
      where: { id: String(id) },
      data: updateData,
    });

    console.log('✅ Resort updated successfully in database:', {
      id: resort.id,
      name: resort.name,
      heroTagline: resort.heroTagline,
      experienceCard1Title: resort.experienceCard1Title
    });

    res.json({
      status: 'success',
      data: { resort },
    });
  } catch (error: any) {
    console.error('❌ Error updating resort:', error);
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      meta: error.meta
    });
    res.status(500).json({
      status: 'error',
      message: 'Failed to update resort: ' + error.message,
    });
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
