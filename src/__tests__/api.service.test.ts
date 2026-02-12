// Tests for API service
import { fetchDoctors } from '../services/api.service';

global.fetch = jest.fn();

describe('api.service', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should fetch and group doctors correctly', async () => {
        const mockApiResponse = [
            {
                name: 'Dr. Smith',
                timezone: 'Australia/Sydney',
                day_of_week: 'Monday',
                available_at: ' 9:00AM',
                available_until: ' 5:00PM',
            },
            {
                name: 'Dr. Smith',
                timezone: 'Australia/Sydney',
                day_of_week: 'Tuesday',
                available_at: ' 9:00AM',
                available_until: ' 5:00PM',
            },
            {
                name: 'Dr. Jones',
                timezone: 'Australia/Perth',
                day_of_week: 'Monday',
                available_at: '10:00AM',
                available_until: ' 3:00PM',
            },
        ];

        (global.fetch as jest.Mock).mockResolvedValue({
            ok: true,
            json: async () => mockApiResponse,
        });

        const doctors = await fetchDoctors();

        expect(doctors).toHaveLength(2);
        expect(doctors[0].name).toBe('Dr. Smith');
        expect(doctors[0].schedules).toHaveLength(2);
        expect(doctors[1].name).toBe('Dr. Jones');
        expect(doctors[1].schedules).toHaveLength(1);
    });

    it('should handle network errors', async () => {
        (global.fetch as jest.Mock).mockRejectedValue(new Error('Network error'));

        await expect(fetchDoctors()).rejects.toThrow(
            'Failed to fetch doctors. Please check your internet connection.'
        );
    });

    it('should handle HTTP errors', async () => {
        (global.fetch as jest.Mock).mockResolvedValue({
            ok: false,
            status: 404,
        });

        await expect(fetchDoctors()).rejects.toThrow();
    });
});
