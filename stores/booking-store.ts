import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { BookingState, Booking, BookingStatus } from '../types';
import { mockBookings } from '../lib/mock-data';

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      bookings: mockBookings,
      isLoading: false,

      addBooking: (bookingData) => {
        const newBooking: Booking = {
          ...bookingData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          bookings: [newBooking, ...state.bookings],
        }));
      },

      updateBookingStatus: (id, status) => {
        set((state) => ({
          bookings: state.bookings.map((booking) =>
            booking.id === id
              ? { ...booking, status, updatedAt: new Date().toISOString() }
              : booking,
          ),
        }));
      },

      getBookingsByStatus: (status) => {
        const { bookings } = get();
        return status ? bookings.filter((booking) => booking.status === status) : bookings;
      },
    }),
    {
      name: 'booking-storage',
    },
  ),
);
