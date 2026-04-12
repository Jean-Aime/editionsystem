import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middleware/errorHandler';

const prisma = new PrismaClient();

// Get all experiences for a specific resort
export const getExperiencesByResort = async (req: Request, res: Response): Promise<void> => {
  try {
    const { resortId } = req.params;

    const experiences = await prisma.experience.findMany({
      where: {
        resortId: String(resortId),
        isActive: true,
      },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
    });

    res.json({
      status: 'success',
      results: experiences.length,
      data: { experiences },
    });
  } catch (error) {
    throw new AppError('Failed to fetch experiences', 500);
  }
};

// Get all experiences (admin)
export const getAllExperiences = async (req: Request, res: Response): Promise<void> => {
  try {
    const experiences = await prisma.experience.findMany({
      include: {
        resort: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
    });

    res.json({
      status: 'success',
      results: experiences.length,
      data: { experiences },
    });
  } catch (error) {
    throw new AppError('Failed to fetch experiences', 500);
  }
};

// Get single experience by ID
export const getExperienceById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const experience = await prisma.experience.findUnique({
      where: { id: String(id) },
      include: {
        resort: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    });

    if (!experience) {
      throw new AppError('Experience not found', 404);
    }

    res.json({
      status: 'success',
      data: { experience },
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to fetch experience', 500);
  }
};

// Create new experience
export const createExperience = async (req: Request, res: Response): Promise<void> => {
  try {
    const experienceData = req.body;

    console.log('Creating experience with data:', experienceData);

    const experience = await prisma.experience.create({
      data: experienceData,
      include: {
        resort: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    });

    console.log('✅ Experience created successfully:', experience.id);

    res.status(201).json({
      status: 'success',
      data: { experience },
    });
  } catch (error) {
    console.error('Error creating experience:', error);
    throw new AppError('Failed to create experience', 500);
  }
};

// Update experience
export const updateExperience = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    console.log('Updating experience:', id, 'with data:', updateData);

    const experience = await prisma.experience.update({
      where: { id: String(id) },
      data: updateData,
      include: {
        resort: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    });

    console.log('✅ Experience updated successfully:', experience.id);

    res.json({
      status: 'success',
      data: { experience },
    });
  } catch (error) {
    console.error('Error updating experience:', error);
    throw new AppError('Failed to update experience', 500);
  }
};

// Delete experience
export const deleteExperience = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    await prisma.experience.delete({
      where: { id: String(id) },
    });

    res.json({
      status: 'success',
      message: 'Experience deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting experience:', error);
    throw new AppError('Failed to delete experience', 500);
  }
};
