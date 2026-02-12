import { DoctorSchedule, Doctor } from '../types/types';

const API_URL = 'https://raw.githubusercontent.com/suyogshiftcare/jsontest/main/available.json';
const REQUEST_TIMEOUT_MS = 10000;

/**
 * Fetches doctor schedules from the remote API and groups them by doctor
 * @returns Promise resolving to an array of Doctor objects with their schedules
 * @throws Error if the request fails or times out
 */
export const fetchDoctors = async (): Promise<Doctor[]> => {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: DoctorSchedule[] = await response.json();

        // Group multiple schedule entries by doctor name to create a single Doctor record
        const doctorMap = new Map<string, Doctor>();

        data.forEach((schedule) => {
            if (!doctorMap.has(schedule.name)) {
                doctorMap.set(schedule.name, {
                    name: schedule.name,
                    timezone: schedule.timezone,
                    schedules: [],
                });
            }

            doctorMap.get(schedule.name)!.schedules.push(schedule);
        });

        return Array.from(doctorMap.values());
    } catch (error) {
        console.error('Failed to fetch doctors:', error);
        throw new Error('Failed to fetch doctors. Please check your internet connection.');
    }
};
