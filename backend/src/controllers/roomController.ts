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
    console.log('Room number being updated to:', updateData.roomNumber);

    const room = await prisma.room.update({
      where: { id: String(id) },
      data: updateData,
    });

    console.log('✅ Room updated successfully:', room.roomNumber);

    res.json({
      status: 'success',
      data: { room },
    });
  } catch (error: any) {
    console.error('❌ Error updating room:', error);
    
    // Check for unique constraint violation
    if (error.code === 'P2002') {
      throw new AppError('Room number already exists for this resort', 400);
    }
    
    throw new AppError(error.message || 'Failed to update room', 500);
  }
};

// Delete room (hard delete)
export const deleteRoom = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    console.log('🗑️ DELETE ROOM REQUEST - Room ID:', id);

    // First check if room exists
    const roomExists = await prisma.room.findUnique({
      where: { id: String(id) },
      include: {
        bookings: true,
        housekeepingTasks: true,
        maintenanceRequests: true,
        availability: true,
        pricing: true,
      }
    });

    if (!roomExists) {
      console.error('❌ Room not found:', id);
      throw new AppError('Room not found', 404);
    }

    console.log('📊 Room found:', roomExists.name);
    console.log('📊 Related records:', {
      bookings: roomExists.bookings.length,
      housekeepingTasks: roomExists.housekeepingTasks.length,
      maintenanceRequests: roomExists.maintenanceRequests.length,
      availability: roomExists.availability.length,
      pricing: roomExists.pricing.length,
    });

    // Delete the room (cascade should handle related records)
    console.log('🗑️ Executing delete...');
    const deletedRoom = await prisma.room.delete({
      where: { id: String(id) },
    });

    console.log('✅ Room deleted successfully:', deletedRoom.name);

    // Verify deletion
    const stillExists = await prisma.room.findUnique({
      where: { id: String(id) },
    });

    if (stillExists) {
      console.error('❌ WARNING: Room still exists after delete!');
    } else {
      console.log('✅ Verified: Room no longer exists in database');
    }

    res.json({
      status: 'success',
      message: 'Room deleted successfully',
    });
  } catch (error: any) {
    console.error('❌ DELETE ROOM ERROR:', error);
    console.error('Error code:', error.code);
    console.error('Error meta:', error.meta);
    throw new AppError(error.message || 'Failed to delete room', 500);
  }
};
