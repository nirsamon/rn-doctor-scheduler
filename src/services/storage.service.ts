/**
 * Local storage service using AsyncStorage
 * Manages persistent storage of user bookings
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Booking } from '../types/types';

const BOOKINGS_KEY = '@doctor_scheduler_bookings';

/**
 * Get all bookings from storage
 */
export const getBookings = async (): Promise<Booking[]> => {
    try {
        const jsonValue = await AsyncStorage.getItem(BOOKINGS_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (error) {
        console.error('Error reading bookings:', error);
        return [];
    }
};

/**
 * Save a new booking
 */
export const saveBooking = async (booking: Booking): Promise<void> => {
    try {
        const existingBookings = await getBookings();

        // Check for duplicate booking
        const isDuplicate = existingBookings.some(
            (b) =>
                b.doctorName === booking.doctorName &&
                b.date === booking.date &&
                b.startTime === booking.startTime
        );

        if (isDuplicate) {
            throw new Error('This time slot is already booked');
        }

        const updatedBookings = [...existingBookings, booking];
        await AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(updatedBookings));
    } catch (error) {
        console.error('Error saving booking:', error);
        throw error;
    }
};

/**
 * Delete a booking by ID
 */
export const deleteBooking = async (bookingId: string): Promise<void> => {
    try {
        const existingBookings = await getBookings();
        const updatedBookings = existingBookings.filter((b) => b.id !== bookingId);
        await AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(updatedBookings));
    } catch (error) {
        console.error('Error deleting booking:', error);
        throw error;
    }
};

/**
 * Check if a specific slot is already booked
 */
export const isSlotBooked = async (
    doctorName: string,
    date: string,
    startTime: string
): Promise<boolean> => {
    try {
        const bookings = await getBookings();
        return bookings.some(
            (b) =>
                b.doctorName === doctorName &&
                b.date === date &&
                b.startTime === startTime
        );
    } catch (error) {
        console.error('Error checking slot availability:', error);
        return false;
    }
};

/**
 * Get bookings for a specific doctor and date
 */
export const getBookingsForDoctorAndDate = async (
    doctorName: string,
    date: string
): Promise<Booking[]> => {
    try {
        const bookings = await getBookings();
        return bookings.filter(
            (b) => b.doctorName === doctorName && b.date === date
        );
    } catch (error) {
        console.error('Error getting bookings for doctor:', error);
        return [];
    }
};
