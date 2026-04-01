import { Request, Response } from 'express';
import prisma from '../config/database';

// Get all dining options for a resort
export const getDiningByResort = async (req: Request, res: Response) => {
  try {
    const resortId = req.params.resortId as string;

    const dining = await prisma.dining.findMany({
      where: {
        resortId,
        isActive: true,
      },
      orderBy: {
        createdAt: 'asc',
      },
    });

    res.json(dining);
  } catch (error) {
    console.error('Error fetching dining:', error);
    res.status(500).json({ error: 'Failed to fetch dining options' });
  }
};

// Get all dining options (admin)
export const getAllDining = async (req: Request, res: Response) => {
  try {
    const dining = await prisma.dining.findMany({
      include: {
        resort: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json(dining);
  } catch (error) {
    console.error('Error fetching all dining:', error);
    res.status(500).json({ error: 'Failed to fetch dining options' });
  }
};

// Get single dining option
export const getDiningById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    const dining = await prisma.dining.findUnique({
      where: { id },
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

    if (!dining) {
      return res.status(404).json({ error: 'Dining option not found' });
    }

    res.json(dining);
  } catch (error) {
    console.error('Error fetching dining:', error);
    res.status(500).json({ error: 'Failed to fetch dining option' });
  }
};

// Create dining option
export const createDining = async (req: Request, res: Response) => {
  try {
    const { resortId, name, type, description, image, cuisine, openingHours, isActive } = req.body;

    // Validate required fields
    if (!resortId || !name || !type || !description || !image) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        required: ['resortId', 'name', 'type', 'description', 'image']
      });
    }

    // Check if resort exists
    const resort = await prisma.resort.findUnique({
      where: { id: resortId },
    });

    if (!resort) {
      return res.status(404).json({ error: 'Resort not found' });
    }

    const dining = await prisma.dining.create({
      data: {
        resortId,
        name,
        type,
        description,
        image,
        cuisine: cuisine || null,
        openingHours: openingHours || null,
        isActive: isActive !== undefined ? isActive : true,
      },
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

    res.status(201).json(dining);
  } catch (error) {
    console.error('Error creating dining:', error);
    res.status(500).json({ error: 'Failed to create dining option' });
  }
};

// Update dining option
export const updateDining = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const { name, type, description, image, cuisine, openingHours, isActive } = req.body;

    // Check if dining exists
    const existingDining = await prisma.dining.findUnique({
      where: { id },
    });

    if (!existingDining) {
      return res.status(404).json({ error: 'Dining option not found' });
    }

    // Validate required fields
    if (!name || !type || !description || !image) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const dining = await prisma.dining.update({
      where: { id },
      data: {
        name,
        type,
        description,
        image,
        cuisine,
        openingHours,
        isActive: isActive !== undefined ? isActive : existingDining.isActive,
      },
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

    res.json(dining);
  } catch (error) {
    console.error('Error updating dining:', error);
    res.status(500).json({ error: 'Failed to update dining option' });
  }
};

// Delete dining option
export const deleteDining = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    // Check if dining exists
    const existingDining = await prisma.dining.findUnique({
      where: { id },
    });

    if (!existingDining) {
      return res.status(404).json({ error: 'Dining option not found' });
    }

    await prisma.dining.delete({
      where: { id },
    });

    res.json({ message: 'Dining option deleted successfully', id });
  } catch (error) {
    console.error('Error deleting dining:', error);
    res.status(500).json({ error: 'Failed to delete dining option' });
  }
};
