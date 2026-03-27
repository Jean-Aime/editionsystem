import { Request, Response } from 'express';
import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';

// Get all rooms for a specific resort
export const getRoomsByResort = async (req: Request, res: Response): Promise<void> => {
  try {
    const { resortId } = req.params;

    const rooms = await prisma.room.findMany({
      where: { resortId: String(resortId) },
      orderBy: { roomNumber: 'asc' },
    });

    res.json({
      status: 'success',
      data: { rooms },
    });
  } catch (error) {
    throw new AppError('Failed to fetch rooms', 500);
  }
};

// Get single room by ID
export const getRoomById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const room = await prisma.room.findUnique({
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

    if (!room) {
      throw new AppError('Room not found', 404);
    }

    res.json({
      status: 'success',
      data: { room },
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to fetch room', 500);
  }
};

// Create new room
export const createRoom = async (req: Request, res: Response): Promise<void> => {
  try {
    const roomData = req.body;

    const room = await prisma.room.create({
      data: roomData,
    });

    res.status(201).json({
      status: 'success',
      data: { room },
    });
  } catch (error) {
    throw new AppError('Failed to create room', 500);
  }
};

// Update room
export const updateRoom = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    console.log('Updating room:', id, 'with data:', updateData);

    const room = await prisma.room.update({
      where: { id: String(id) },
      data: updateData,
    });

    res.json({
      status: 'success',
      data: { room },
    });
  } catch (error) {
    console.error('Error updating room:', error);
    throw new AppError('Failed to update room', 500);
  }
};

// Delete room (soft delete)
export const deleteRoom = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    await prisma.room.update({
      where: { id: String(id) },
      data: { isActive: false },
    });

    res.json({
      status: 'success',
      message: 'Room deleted successfully',
    });
  } catch (error) {
    throw new AppError('Failed to delete room', 500);
  }
};
