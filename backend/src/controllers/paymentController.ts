import { Request, Response } from 'express';
import Stripe from 'stripe';
import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { AuthRequest } from '../middleware/auth';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2025-02-24.acacia',
});

export const createPaymentIntent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    const { bookingId } = req.body;

    if (!bookingId) {
      throw new AppError('Booking ID is required', 400);
    }

    // Get booking details
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        user: true,
        resort: true,
      },
    });

    if (!booking) {
      throw new AppError('Booking not found', 404);
    }

    if (booking.userId !== userId) {
      throw new AppError('Unauthorized', 403);
    }

    // Create Stripe payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(Number(booking.totalAmount) * 100), // Convert to cents
      currency: booking.resort.currency.toLowerCase(),
      metadata: {
        bookingId: booking.id,
        bookingNumber: booking.bookingNumber,
        userId: booking.userId,
        resortId: booking.resortId,
      },
      description: `Booking ${booking.bookingNumber} - ${booking.resort.name}`,
    });

    // Create payment record
    const payment = await prisma.payment.create({
      data: {
        bookingId: booking.id,
        userId: booking.userId,
        amount: booking.totalAmount,
        currency: booking.resort.currency,
        method: 'STRIPE',
        status: 'PENDING',
        stripePaymentId: paymentIntent.id,
      },
    });

    res.json({
      status: 'success',
      data: {
        clientSecret: paymentIntent.client_secret,
        paymentId: payment.id,
      },
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to create payment intent', 500);
  }
};

export const confirmPayment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { paymentId, stripePaymentId } = req.body;

    if (!paymentId || !stripePaymentId) {
      throw new AppError('Payment ID and Stripe Payment ID are required', 400);
    }

    // Verify payment with Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(stripePaymentId);

    if (paymentIntent.status !== 'succeeded') {
      throw new AppError('Payment not completed', 400);
    }

    // Update payment record
    const payment = await prisma.payment.update({
      where: { id: paymentId },
      data: {
        status: 'COMPLETED',
        stripeChargeId: paymentIntent.latest_charge as string,
        transactionId: paymentIntent.id,
      },
      include: {
        booking: true,
      },
    });

    // Update booking status to CONFIRMED
    await prisma.booking.update({
      where: { id: payment.bookingId },
      data: {
        status: 'CONFIRMED',
        confirmedAt: new Date(),
      },
    });

    res.json({
      status: 'success',
      data: { payment },
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to confirm payment', 500);
  }
};

export const getPaymentsByBooking = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { bookingId } = req.params;

    const payments = await prisma.payment.findMany({
      where: { bookingId: String(bookingId) },
      orderBy: { createdAt: 'desc' },
    });

    res.json({
      status: 'success',
      results: payments.length,
      data: { payments },
    });
  } catch (error) {
    throw new AppError('Failed to fetch payments', 500);
  }
};

export const refundPayment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { paymentId } = req.params;
    const { amount, reason } = req.body;

    const payment = await prisma.payment.findUnique({
      where: { id: String(paymentId) },
    });

    if (!payment) {
      throw new AppError('Payment not found', 404);
    }

    if (payment.status !== 'COMPLETED') {
      throw new AppError('Only completed payments can be refunded', 400);
    }

    if (!payment.stripeChargeId) {
      throw new AppError('No Stripe charge ID found', 400);
    }

    // Create refund in Stripe
    const refund = await stripe.refunds.create({
      charge: payment.stripeChargeId,
      amount: amount ? Math.round(Number(amount) * 100) : undefined,
      reason: reason || 'requested_by_customer',
    });

    // Update payment record
    const updatedPayment = await prisma.payment.update({
      where: { id: String(paymentId) },
      data: {
        status: amount && Number(amount) < Number(payment.amount) ? 'PARTIALLY_REFUNDED' : 'REFUNDED',
        refundAmount: amount || payment.amount,
        refundedAt: new Date(),
      },
    });

    res.json({
      status: 'success',
      data: { payment: updatedPayment, refund },
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to process refund', 500);
  }
};
