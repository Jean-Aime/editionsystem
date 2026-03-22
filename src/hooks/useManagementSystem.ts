"use client";

import { useState, useEffect } from 'react';
import { resorts as initialResorts, Resort } from '../data/resorts';

export interface Booking {
  id: string;
  resortId: number;
  resortName: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  totalPrice: number;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}

export const useManagementSystem = () => {
  const [resorts, setResorts] = useState<Resort[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Load data on mount
  useEffect(() => {
    const savedResorts = localStorage.getItem('mpho_resorts');
    const savedBookings = localStorage.getItem('mpho_bookings');

    if (savedResorts) {
      setResorts(JSON.parse(savedResorts));
    } else {
      setResorts(initialResorts);
      localStorage.setItem('mpho_resorts', JSON.stringify(initialResorts));
    }

    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    }
  }, []);

  // Save resorts whenever they change
  const updateResorts = (newResorts: Resort[]) => {
    setResorts(newResorts);
    localStorage.setItem('mpho_resorts', JSON.stringify(newResorts));
  };

  // Save bookings whenever they change
  const updateBookings = (newBookings: Booking[]) => {
    setBookings(newBookings);
    localStorage.setItem('mpho_bookings', JSON.stringify(newBookings));
  };

  const addBooking = (booking: Omit<Booking, 'id' | 'status' | 'createdAt'>) => {
    const newBooking: Booking = {
      ...booking,
      id: Math.random().toString(36).substr(2, 9),
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    updateBookings([newBooking, ...bookings]);
    return newBooking;
  };

  const cancelBooking = (id: string) => {
    updateBookings(bookings.map(b => b.id === id ? { ...b, status: 'cancelled' } : b));
  };

  const deleteResort = (id: number) => {
    updateResorts(resorts.filter(r => r.id !== id));
  };

  return {
    resorts,
    bookings,
    addBooking,
    cancelBooking,
    deleteResort,
    setResorts: updateResorts
  };
};