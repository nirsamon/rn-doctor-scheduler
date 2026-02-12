/**
 * Utility functions for date and time operations
 * Handles parsing, formatting, and time slot generation
 */
import { DoctorSchedule, TimeSlot } from '../types/types';

/**
 * Parse time string (e.g., " 9:00AM", "11:00AM") to minutes since midnight
 */
export const parseTimeToMinutes = (timeStr: string): number => {
    const cleaned = timeStr.trim();
    const match = cleaned.match(/(\d+):(\d+)(AM|PM)/i);

    if (!match) {
        throw new Error(`Invalid time format: ${timeStr}`);
    }

    let hours = parseInt(match[1], 10);
    const minutes = parseInt(match[2], 10);
    const period = match[3].toUpperCase();

    // Convert to 24-hour format
    if (period === 'PM' && hours !== 12) {
        hours += 12;
    } else if (period === 'AM' && hours === 12) {
        hours = 0;
    }

    return hours * 60 + minutes;
};

/**
 * Convert minutes since midnight to time string (e.g., "9:00 AM")
 */
export const minutesToTimeString = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;

    return `${displayHours}:${mins.toString().padStart(2, '0')} ${period}`;
};

/**
 * Generate 30-minute time slots from a schedule
 */
export const generateTimeSlots = (schedule: DoctorSchedule): TimeSlot[] => {
    const slots: TimeSlot[] = [];
    const startMinutes = parseTimeToMinutes(schedule.available_at);
    const endMinutes = parseTimeToMinutes(schedule.available_until);

    let currentMinutes = startMinutes;

    while (currentMinutes + 30 <= endMinutes) {
        slots.push({
            startTime: minutesToTimeString(currentMinutes),
            endTime: minutesToTimeString(currentMinutes + 30),
            isAvailable: true,
        });
        currentMinutes += 30;
    }

    return slots;
};

/**
 * Get the day of week for a given date
 */
export const getDayOfWeek = (date: Date): string => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[date.getDay()];
};

/**
 * Format date for display (e.g., "Mon, Feb 12, 2026")
 */
export const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

/**
 * Get next 7 days starting from today
 */
export const getNextSevenDays = (): Date[] => {
    const days: Date[] = [];
    const today = new Date();

    for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        days.push(date);
    }

    return days;
};
