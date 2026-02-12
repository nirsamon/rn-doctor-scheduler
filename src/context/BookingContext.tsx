/**
 * Global state management for user bookings
 * Handles loading, creating, and canceling appointments
 */
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Booking } from '../types/types';
import {
    getBookings,
    saveBooking,
    deleteBooking,
    isSlotBooked,
} from '../services/storage.service';

interface BookingContextType {
    bookings: Booking[];
    loading: boolean;
    addBooking: (booking: Booking) => Promise<void>;
    removeBooking: (bookingId: string) => Promise<void>;
    checkSlotAvailability: (doctorName: string, date: string, startTime: string) => Promise<boolean>;
    refreshBookings: () => Promise<void>;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);

    const loadBookings = async () => {
        try {
            setLoading(true);
            const data = await getBookings();
            // Sort by date (upcoming first)
            const sorted = data.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
            setBookings(sorted);
        } catch (error) {
            console.error('Error loading bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadBookings();
    }, []);

    const addBooking = async (booking: Booking) => {
        await saveBooking(booking);
        await loadBookings();
    };

    const removeBooking = async (bookingId: string) => {
        await deleteBooking(bookingId);
        await loadBookings();
    };

    const checkSlotAvailability = async (
        doctorName: string,
        date: string,
        startTime: string
    ): Promise<boolean> => {
        const booked = await isSlotBooked(doctorName, date, startTime);
        return !booked;
    };

    return (
        <BookingContext.Provider
            value={{
                bookings,
                loading,
                addBooking,
                removeBooking,
                checkSlotAvailability,
                refreshBookings: loadBookings,
            }}
        >
            {children}
        </BookingContext.Provider>
    );
};

export const useBookings = () => {
    const context = useContext(BookingContext);
    if (context === undefined) {
        throw new Error('useBookings must be used within a BookingProvider');
    }
    return context;
};
