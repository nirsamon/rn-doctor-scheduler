// Tests for date utilities and slot generation
import {
    parseTimeToMinutes,
    minutesToTimeString,
    generateTimeSlots,
    getDayOfWeek,
    formatDate,
    getNextSevenDays,
} from '../utils/dateUtils';
import { DoctorSchedule } from '../types/types';

describe('dateUtils', () => {
    describe('parseTimeToMinutes', () => {
        it('should parse AM times correctly', () => {
            expect(parseTimeToMinutes(' 9:00AM')).toBe(540); // 9 * 60
            expect(parseTimeToMinutes('11:30AM')).toBe(690); // 11 * 60 + 30
        });

        it('should parse PM times correctly', () => {
            expect(parseTimeToMinutes(' 1:00PM')).toBe(780); // 13 * 60
            expect(parseTimeToMinutes(' 5:30PM')).toBe(1050); // 17 * 60 + 30
        });

        it('should handle noon correctly', () => {
            expect(parseTimeToMinutes('12:00PM')).toBe(720); // 12 * 60
        });

        it('should handle midnight correctly', () => {
            expect(parseTimeToMinutes('12:00AM')).toBe(0);
        });

        it('should throw error for invalid format', () => {
            expect(() => parseTimeToMinutes('invalid')).toThrow();
        });
    });

    describe('minutesToTimeString', () => {
        it('should convert minutes to time string correctly', () => {
            expect(minutesToTimeString(540)).toBe('9:00 AM');
            expect(minutesToTimeString(780)).toBe('1:00 PM');
            expect(minutesToTimeString(1050)).toBe('5:30 PM');
        });

        it('should handle midnight correctly', () => {
            expect(minutesToTimeString(0)).toBe('12:00 AM');
        });

        it('should handle noon correctly', () => {
            expect(minutesToTimeString(720)).toBe('12:00 PM');
        });
    });

    describe('generateTimeSlots', () => {
        it('should generate 30-minute slots correctly', () => {
            const schedule: DoctorSchedule = {
                name: 'Test Doctor',
                timezone: 'Australia/Sydney',
                day_of_week: 'Monday',
                available_at: ' 9:00AM',
                available_until: '11:00AM',
            };

            const slots = generateTimeSlots(schedule);

            expect(slots).toHaveLength(4); // 9:00-9:30, 9:30-10:00, 10:00-10:30, 10:30-11:00
            expect(slots[0].startTime).toBe('9:00 AM');
            expect(slots[0].endTime).toBe('9:30 AM');
            expect(slots[3].startTime).toBe('10:30 AM');
            expect(slots[3].endTime).toBe('11:00 AM');
        });

        it('should handle slots that do not end on exact 30-minute boundary', () => {
            const schedule: DoctorSchedule = {
                name: 'Test Doctor',
                timezone: 'Australia/Sydney',
                day_of_week: 'Monday',
                available_at: ' 9:00AM',
                available_until: '10:15AM',
            };

            const slots = generateTimeSlots(schedule);

            // Should only generate slots that fit completely within the window
            expect(slots).toHaveLength(2); // 9:00-9:30, 9:30-10:00
            expect(slots[slots.length - 1].endTime).toBe('10:00 AM');
        });

        it('should handle short time windows', () => {
            const schedule: DoctorSchedule = {
                name: 'Test Doctor',
                timezone: 'Australia/Sydney',
                day_of_week: 'Monday',
                available_at: ' 9:00AM',
                available_until: ' 9:15AM',
            };

            const slots = generateTimeSlots(schedule);

            expect(slots).toHaveLength(0); // No 30-minute slots fit
        });

        it('should handle cross-noon schedules', () => {
            const schedule: DoctorSchedule = {
                name: 'Test Doctor',
                timezone: 'Australia/Sydney',
                day_of_week: 'Monday',
                available_at: '11:00AM',
                available_until: ' 1:00PM',
            };

            const slots = generateTimeSlots(schedule);

            expect(slots).toHaveLength(4);
            expect(slots[0].startTime).toBe('11:00 AM');
            expect(slots[1].startTime).toBe('11:30 AM');
            expect(slots[2].startTime).toBe('12:00 PM');
            expect(slots[3].startTime).toBe('12:30 PM');
        });
    });

    describe('getDayOfWeek', () => {
        it('should return correct day of week', () => {
            const date = new Date('2026-02-12'); // Thursday
            expect(getDayOfWeek(date)).toBe('Thursday');
        });
    });

    describe('formatDate', () => {
        it('should format date correctly', () => {
            const date = new Date('2026-02-12');
            const formatted = formatDate(date);
            expect(formatted).toContain('Feb');
            expect(formatted).toContain('12');
            expect(formatted).toContain('2026');
        });
    });

    describe('getNextSevenDays', () => {
        it('should return 7 days starting from today', () => {
            const days = getNextSevenDays();
            expect(days).toHaveLength(7);

            // Check that days are sequential
            for (let i = 1; i < days.length; i++) {
                const diff = days[i].getTime() - days[i - 1].getTime();
                expect(diff).toBe(24 * 60 * 60 * 1000); // 1 day in milliseconds
            }
        });
    });
});
