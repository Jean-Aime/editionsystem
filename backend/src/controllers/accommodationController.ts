import { Request, Response } from 'express';
import prisma from '../config/database';

// Get all accommodations for a resort
export const getAccommodationsByResort = async (req: Request, res: Response) => {
  try {
    const resortId = req.params.resortId as string;

    const accommodations = await prisma.accommodation.findMany({
      where: {
        resortId,
        isActive: true,
      },
      orderBy: {
        sortOrder: 'asc',
      },
    });

    res.json(accommodations);
  } catch (error) {
    console.error('Error fetching accommodations:', error);
    res.status(500).json({ error: 'Failed to fetch accommodations' });
  }
};

// Get all accommodations (admin)
export const getAllAccommodations = async (req: Request, res: Response) => {
  try {
    const accommodations = await prisma.accommodation.findMany({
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

    res.json(accommodations);
  } catch (error) {
    console.error('Error fetching all accommodations:', error);
    res.status(500).json({ error: 'Failed to fetch accommodations' });
  }
};

// Get single accommodation
export const getAccommodationById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    const accommodation = await prisma.accommodation.findUnique({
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

    if (!accommodation) {
      return res.status(404).json({ error: 'Accommodation not found' });
    }

    res.json(accommodation);
  } catch (error) {
    console.error('Error fetching accommodation:', error);
    res.status(500).json({ error: 'Failed to fetch accommodation' });
  }
};

// Create accommodation
export const createAccommodation = async (req: Request, res: Response) => {
  try {
    const {
      resortId,
      name,
      type,
      category,
      description,
      image,
      gallery,
      size,
      maxOccupancy,
      bedConfiguration,
      amenities,
      features,
      viewType,
      sortOrder,
      isActive,
    } = req.body;

    // Validate required fields
    if (!resortId || !name || !type || !category || !description || !image) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        required: ['resortId', 'name', 'type', 'category', 'description', 'image']
      });
    }

    // Check if resort exists
    const resort = await prisma.resort.findUnique({
      where: { id: resortId },
    });

    if (!resort) {
      return res.status(404).json({ error: 'Resort not found' });
    }

    const accommodation = await prisma.accommodation.create({
      data: {
        resortId,
        name,
        type,
        category,
        description,
        image,
        gallery: gallery || null,
        size: size || null,
        maxOccupancy: maxOccupancy || null,
        bedConfiguration: bedConfiguration || null,
        amenities: amenities || null,
        features: features || null,
        viewType: viewType || null,
        sortOrder: sortOrder || 0,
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

    res.status(201).json(accommodation);
  } catch (error) {
    console.error('Error creating accommodation:', error);
    res.status(500).json({ error: 'Failed to create accommodation' });
  }
};

// Update accommodation
export const updateAccommodation = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const {
      name,
      type,
      category,
      description,
      image,
      gallery,
      size,
      maxOccupancy,
      bedConfiguration,
      amenities,
      features,
      viewType,
      sortOrder,
      isActive,
    } = req.body;

    // Check if accommodation exists
    const existingAccommodation = await prisma.accommodation.findUnique({
      where: { id },
    });

    if (!existingAccommodation) {
      return res.status(404).json({ error: 'Accommodation not found' });
    }

    // Validate required fields
    if (!name || !type || !category || !description || !image) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const accommodation = await prisma.accommodation.update({
      where: { id },
      data: {
        name,
        type,
        category,
        description,
        image,
        gallery,
        size,
        maxOccupancy,
        bedConfiguration,
        amenities,
        features,
        viewType,
        sortOrder: sortOrder !== undefined ? sortOrder : existingAccommodation.sortOrder,
        isActive: isActive !== undefined ? isActive : existingAccommodation.isActive,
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

    res.json(accommodation);
  } catch (error) {
    console.error('Error updating accommodation:', error);
    res.status(500).json({ error: 'Failed to update accommodation' });
  }
};

// Delete accommodation
export const deleteAccommodation = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    // Check if accommodation exists
    const existingAccommodation = await prisma.accommodation.findUnique({
      where: { id },
    });

    if (!existingAccommodation) {
      return res.status(404).json({ error: 'Accommodation not found' });
    }

    await prisma.accommodation.delete({
      where: { id },
    });

    res.json({ message: 'Accommodation deleted successfully', id });
  } catch (error) {
    console.error('Error deleting accommodation:', error);
    res.status(500).json({ error: 'Failed to delete accommodation' });
  }
};
