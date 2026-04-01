import { Request, Response } from 'express';
import prisma from '../config/database';

// Get all dining page content sections
export const getAllDiningPageContent = async (req: Request, res: Response) => {
  try {
    const { resortId } = req.query;

    const where: any = { isActive: true };
    if (resortId && resortId !== 'all') {
      where.OR = [
        { resortId: resortId as string },
        { resortId: null } // Include global content
      ];
    }

    const content = await prisma.diningPageContent.findMany({
      where,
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
        sortOrder: 'asc',
      },
    });

    res.json(content);
  } catch (error) {
    console.error('Error fetching dining page content:', error);
    res.status(500).json({ error: 'Failed to fetch dining page content' });
  }
};

// Get all dining page content (admin - includes inactive)
export const getAllDiningPageContentAdmin = async (req: Request, res: Response) => {
  try {
    const content = await prisma.diningPageContent.findMany({
      include: {
        resort: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
      orderBy: [
        { sortOrder: 'asc' },
        { createdAt: 'desc' },
      ],
    });

    res.json(content);
  } catch (error) {
    console.error('Error fetching dining page content:', error);
    res.status(500).json({ error: 'Failed to fetch dining page content' });
  }
};

// Get single dining page content section
export const getDiningPageContentById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    const content = await prisma.diningPageContent.findUnique({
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

    if (!content) {
      return res.status(404).json({ error: 'Content section not found' });
    }

    res.json(content);
  } catch (error) {
    console.error('Error fetching content section:', error);
    res.status(500).json({ error: 'Failed to fetch content section' });
  }
};

// Create dining page content section
export const createDiningPageContent = async (req: Request, res: Response) => {
  try {
    const {
      resortId,
      sectionType,
      title,
      subtitle,
      description,
      image,
      gallery,
      tags,
      sortOrder,
      isActive,
      metadata,
    } = req.body;

    // Validate required fields
    if (!sectionType) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        required: ['sectionType']
      });
    }

    // If resortId is provided, verify resort exists
    if (resortId) {
      const resort = await prisma.resort.findUnique({
        where: { id: resortId },
      });

      if (!resort) {
        return res.status(404).json({ error: 'Resort not found' });
      }
    }

    const content = await prisma.diningPageContent.create({
      data: {
        resortId: resortId || null,
        sectionType,
        title: title || null,
        subtitle: subtitle || null,
        description: description || null,
        image: image || null,
        gallery: gallery || null,
        tags: tags || null,
        sortOrder: sortOrder || 0,
        isActive: isActive !== undefined ? isActive : true,
        metadata: metadata || null,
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

    res.status(201).json(content);
  } catch (error) {
    console.error('Error creating content section:', error);
    res.status(500).json({ error: 'Failed to create content section' });
  }
};

// Update dining page content section
export const updateDiningPageContent = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const {
      resortId,
      sectionType,
      title,
      subtitle,
      description,
      image,
      gallery,
      tags,
      sortOrder,
      isActive,
      metadata,
    } = req.body;

    // Check if content exists
    const existingContent = await prisma.diningPageContent.findUnique({
      where: { id },
    });

    if (!existingContent) {
      return res.status(404).json({ error: 'Content section not found' });
    }

    // Validate required fields
    if (!sectionType) {
      return res.status(400).json({ error: 'Section type is required' });
    }

    // If resortId is provided, verify resort exists
    if (resortId) {
      const resort = await prisma.resort.findUnique({
        where: { id: resortId },
      });

      if (!resort) {
        return res.status(404).json({ error: 'Resort not found' });
      }
    }

    const content = await prisma.diningPageContent.update({
      where: { id },
      data: {
        resortId: resortId !== undefined ? resortId : existingContent.resortId,
        sectionType,
        title,
        subtitle,
        description,
        image,
        gallery,
        tags,
        sortOrder: sortOrder !== undefined ? sortOrder : existingContent.sortOrder,
        isActive: isActive !== undefined ? isActive : existingContent.isActive,
        metadata,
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

    res.json(content);
  } catch (error) {
    console.error('Error updating content section:', error);
    res.status(500).json({ error: 'Failed to update content section' });
  }
};

// Delete dining page content section
export const deleteDiningPageContent = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    // Check if content exists
    const existingContent = await prisma.diningPageContent.findUnique({
      where: { id },
    });

    if (!existingContent) {
      return res.status(404).json({ error: 'Content section not found' });
    }

    await prisma.diningPageContent.delete({
      where: { id },
    });

    res.json({ message: 'Content section deleted successfully', id });
  } catch (error) {
    console.error('Error deleting content section:', error);
    res.status(500).json({ error: 'Failed to delete content section' });
  }
};

// Reorder content sections
export const reorderDiningPageContent = async (req: Request, res: Response) => {
  try {
    const { sections } = req.body; // Array of { id, sortOrder }

    if (!Array.isArray(sections)) {
      return res.status(400).json({ error: 'Sections must be an array' });
    }

    // Update all sections in a transaction
    await prisma.$transaction(
      sections.map(({ id, sortOrder }) =>
        prisma.diningPageContent.update({
          where: { id },
          data: { sortOrder },
        })
      )
    );

    res.json({ message: 'Content sections reordered successfully' });
  } catch (error) {
    console.error('Error reordering content sections:', error);
    res.status(500).json({ error: 'Failed to reorder content sections' });
  }
};
