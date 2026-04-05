import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Get accommodation page content by resort ID
export const getAccommodationPageContent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { resortId } = req.params;
    const resortIdString = Array.isArray(resortId) ? resortId[0] : resortId;

    const content = await prisma.accommodationPageContent.findMany({
      where: resortIdString ? { resortId: resortIdString } : {},
      orderBy: { sortOrder: 'asc' },
    });

    res.json({
      status: 'success',
      data: { content },
    });
  } catch (error: any) {
    console.error('Error fetching accommodation page content:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch accommodation page content',
    });
  }
};

// Get single accommodation page content by ID
export const getAccommodationPageContentById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const idString = Array.isArray(id) ? id[0] : id;

    const content = await prisma.accommodationPageContent.findUnique({
      where: { id: idString },
      include: { resort: true },
    });

    if (!content) {
      res.status(404).json({
        status: 'error',
        message: 'Content not found',
      });
      return;
    }

    res.json({
      status: 'success',
      data: { content },
    });
  } catch (error: any) {
    console.error('Error fetching accommodation page content:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch accommodation page content',
    });
  }
};

// Create accommodation page content
export const createAccommodationPageContent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { resortId, heroBackgroundImage, ...rest } = req.body;

    const content = await prisma.accommodationPageContent.create({
      data: {
        ...rest,
        resortId: resortId || null,
        heroImage: heroBackgroundImage || null,
      },
    });

    res.status(201).json({
      status: 'success',
      data: { content },
    });
  } catch (error: any) {
    console.error('Error creating accommodation page content:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to create accommodation page content: ' + error.message,
    });
  }
};

// Update accommodation page content
export const updateAccommodationPageContent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const idString = Array.isArray(id) ? id[0] : id;
    const { resortId, heroBackgroundImage, id: _id, createdAt, updatedAt, resort, ...rest } = req.body;

    const content = await prisma.accommodationPageContent.update({
      where: { id: idString },
      data: {
        ...rest,
        resortId: resortId || null,
        heroImage: heroBackgroundImage || null,
      },
    });

    res.json({
      status: 'success',
      data: { content },
    });
  } catch (error: any) {
    console.error('Error updating accommodation page content:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to update accommodation page content: ' + error.message,
    });
  }
};

// Delete accommodation page content
export const deleteAccommodationPageContent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const idString = Array.isArray(id) ? id[0] : id;

    await prisma.accommodationPageContent.delete({
      where: { id: idString },
    });

    res.json({
      status: 'success',
      message: 'Content deleted successfully',
    });
  } catch (error: any) {
    console.error('Error deleting accommodation page content:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to delete accommodation page content: ' + error.message,
    });
  }
};
