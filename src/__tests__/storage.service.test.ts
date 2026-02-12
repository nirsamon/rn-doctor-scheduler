// Tests for storage service
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    getBookings,
    saveBooking,
    deleteBooking,
    isSlotBooked,
    getBookingsForDoctorAndDate,
} from '../services/storage.service';
import { Booking } from '../types/types';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
    getItem: jest.fn(),
    setItem: jest.fn(),
    removeItem: jest.fn(),
}));

describe('storage.service', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('getBookings', () => {
        it('should return empty array when no bookings exist', async () => {
            (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);
            const bookings = await getBookings();
            expect(bookings).toEqual([]);
        });

        it('should return parsed bookings', async () => {
            const mockBookings: Booking[] = [
                {
                    id: '1',
                    doctorName: 'Dr. Smith',
                    date: '2026-02-15',
                    dayOfWeek: 'Saturday',
                    startTime: '9:00 AM',
                    endTime: '9:30 AM',
                    createdAt: '2026-02-12T00:00:00.000Z',
                },
            ];

            (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(mockBookings));
            const bookings = await getBookings();
            expect(bookings).toEqual(mockBookings);
        });

        it('should handle errors gracefully', async () => {
            (AsyncStorage.getItem as jest.Mock).mockRejectedValue(new Error('Storage error'));
            const bookings = await getBookings();
            expect(bookings).toEqual([]);
        });
    });

    describe('saveBooking', () => {
        it('should save a new booking', async () => {
            (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify([]));

            const newBooking: Booking = {
                id: '1',
                doctorName: 'Dr. Smith',
                date: '2026-02-15',
                dayOfWeek: 'Saturday',
                startTime: '9:00 AM',
                endTime: '9:30 AM',
                createdAt: '2026-02-12T00:00:00.000Z',
            };

            await saveBooking(newBooking);

            expect(AsyncStorage.setItem).toHaveBeenCalledWith(
                '@doctor_scheduler_bookings',
                JSON.stringify([newBooking])
            );
        });

        it('should prevent duplicate bookings', async () => {
            const existingBooking: Booking = {
                id: '1',
                doctorName: 'Dr. Smith',
                date: '2026-02-15',
                dayOfWeek: 'Saturday',
                startTime: '9:00 AM',
                endTime: '9:30 AM',
                createdAt: '2026-02-12T00:00:00.000Z',
            };

            (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
                JSON.stringify([existingBooking])
            );

            const duplicateBooking: Booking = {
                id: '2',
                doctorName: 'Dr. Smith',
                date: '2026-02-15',
                dayOfWeek: 'Saturday',
                startTime: '9:00 AM',
                endTime: '9:30 AM',
                createdAt: '2026-02-12T00:00:00.000Z',
            };

            await expect(saveBooking(duplicateBooking)).rejects.toThrow(
                'This time slot is already booked'
            );
        });

        it('should allow same doctor at different times', async () => {
            const existingBooking: Booking = {
                id: '1',
                doctorName: 'Dr. Smith',
                date: '2026-02-15',
                dayOfWeek: 'Saturday',
                startTime: '9:00 AM',
                endTime: '9:30 AM',
                createdAt: '2026-02-12T00:00:00.000Z',
            };

            (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
                JSON.stringify([existingBooking])
            );

            const newBooking: Booking = {
                id: '2',
                doctorName: 'Dr. Smith',
                date: '2026-02-15',
                dayOfWeek: 'Saturday',
                startTime: '10:00 AM',
                endTime: '10:30 AM',
                createdAt: '2026-02-12T00:00:00.000Z',
            };

            await saveBooking(newBooking);

            expect(AsyncStorage.setItem).toHaveBeenCalledWith(
                '@doctor_scheduler_bookings',
                JSON.stringify([existingBooking, newBooking])
            );
        });
    });

    describe('deleteBooking', () => {
        it('should delete a booking by id', async () => {
            const bookings: Booking[] = [
                {
                    id: '1',
                    doctorName: 'Dr. Smith',
                    date: '2026-02-15',
                    dayOfWeek: 'Saturday',
                    startTime: '9:00 AM',
                    endTime: '9:30 AM',
                    createdAt: '2026-02-12T00:00:00.000Z',
                },
                {
                    id: '2',
                    doctorName: 'Dr. Jones',
                    date: '2026-02-16',
                    dayOfWeek: 'Sunday',
                    startTime: '10:00 AM',
                    endTime: '10:30 AM',
                    createdAt: '2026-02-12T00:00:00.000Z',
                },
            ];

            (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(bookings));

            await deleteBooking('1');

            expect(AsyncStorage.setItem).toHaveBeenCalledWith(
                '@doctor_scheduler_bookings',
                JSON.stringify([bookings[1]])
            );
        });
    });

    describe('isSlotBooked', () => {
        it('should return true if slot is booked', async () => {
            const bookings: Booking[] = [
                {
                    id: '1',
                    doctorName: 'Dr. Smith',
                    date: '2026-02-15',
                    dayOfWeek: 'Saturday',
                    startTime: '9:00 AM',
                    endTime: '9:30 AM',
                    createdAt: '2026-02-12T00:00:00.000Z',
                },
            ];

            (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(bookings));

            const result = await isSlotBooked('Dr. Smith', '2026-02-15', '9:00 AM');
            expect(result).toBe(true);
        });

        it('should return false if slot is not booked', async () => {
            (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify([]));

            const result = await isSlotBooked('Dr. Smith', '2026-02-15', '9:00 AM');
            expect(result).toBe(false);
        });
    });

    describe('getBookingsForDoctorAndDate', () => {
        it('should return bookings for specific doctor and date', async () => {
            const bookings: Booking[] = [
                {
                    id: '1',
                    doctorName: 'Dr. Smith',
                    date: '2026-02-15',
                    dayOfWeek: 'Saturday',
                    startTime: '9:00 AM',
                    endTime: '9:30 AM',
                    createdAt: '2026-02-12T00:00:00.000Z',
                },
                {
                    id: '2',
                    doctorName: 'Dr. Smith',
                    date: '2026-02-16',
                    dayOfWeek: 'Sunday',
                    startTime: '10:00 AM',
                    endTime: '10:30 AM',
                    createdAt: '2026-02-12T00:00:00.000Z',
                },
                {
                    id: '3',
                    doctorName: 'Dr. Jones',
                    date: '2026-02-15',
                    dayOfWeek: 'Saturday',
                    startTime: '11:00 AM',
                    endTime: '11:30 AM',
                    createdAt: '2026-02-12T00:00:00.000Z',
                },
            ];

            (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(bookings));

            const result = await getBookingsForDoctorAndDate('Dr. Smith', '2026-02-15');
            expect(result).toEqual([bookings[0]]);
        });
    });
});
