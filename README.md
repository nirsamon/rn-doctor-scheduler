# Doctor Appointment Scheduler

A React Native mobile application for browsing doctor availability and booking 30-minute appointment slots. The app provides an intuitive interface for managing medical appointments with built-in conflict prevention.

## Setup & Installation

### Prerequisites

- Node.js v16 or higher
- npm or yarn
- Expo Go app (for mobile testing) or Android/iOS emulator

### Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm start
   ```

3. **Run on your device or emulator**:
   - For Android: Press `a` in the terminal or run `npm run android`
   - For iOS: Press `i` in the terminal or run `npm run ios`
   - For Web: Press `w` in the terminal or run `npm run web`

### Running Tests

```bash
# Run all tests with coverage
npm test
```

## Demo Video

[![Watch the demo video](https://img.shields.io/badge/Watch%20Demo-YouTube-red?style=for-the-badge)](https://github.com/nirsamon/rn-doctor-scheduler/releases/tag/v1.0.0#:~:text=Screen.Recording.2026%2D02%2D12.at.4.30.28.PM.mov)

Check out this video to see the app in action: [YouTube Link](YOUR_VIDEO_LINK_HERE)

## Usage

### Main Features

**Doctors Tab**
- View all available doctors with their specialties and availability
- Search doctors by name using the search bar
- Tap a doctor card to view their detailed weekly schedule

**Booking an Appointment**
1. Select a doctor from the list
2. View their availability for the next 7 days
3. Choose an available 30-minute time slot (grayed out slots are unavailable)
4. Review appointment details and confirm booking
5. Appointment is saved locally on your device

**My Bookings Tab**
- View all your scheduled appointments
- Cancel upcoming appointments
- Appointments are sorted by date

## Project Architecture

### Core Components

**Contexts**
- `DoctorContext` - Manages fetching and caching doctor availability data
- `BookingContext` - Manages local booking state and persistence

**Services**
- `api.service.ts` - Fetches doctor schedules from remote API, groups by doctor
- `storage.service.ts` - Handles local storage of bookings using AsyncStorage

**Utilities**
- `dateUtils.ts` - Time parsing, slot generation, date formatting

**Screens**
- `DoctorsListScreen` - Doctor browsing with search
- `DoctorDetailScreen` - Doctor schedule and time slot selection
- `BookingConfirmationScreen` - Appointment confirmation
- `MyBookingsScreen` - Booking management and cancellation

### Data Flow

```
API → DoctorContext (fetches & groups by doctor)
                ↓
        DoctorDetailScreen (displays availability)
                ↓
      BookingConfirmationScreen (confirms booking)
                ↓
        BookingContext → AsyncStorage (persists booking)
```

## Assumptions & Design Decisions

### API Data Handling
- Doctor availability is fetched once on app load and cached
- Multiple schedule entries for the same doctor are grouped into a single doctor record
- Time zones are stored but times are displayed as-is without conversion

### Booking Storage
- Bookings are persisted locally using AsyncStorage since no backend API exists
- Each device maintains its own set of bookings
- Past appointments cannot be cancelled (only future appointments)

### Time Slot Generation
- 30-minute slots are generated from each doctor's available start and end times
- If a schedule ends at an odd time (e.g., 4:15 PM), the final slot is excluded to maintain 30-minute intervals

### Availability Constraints
- Users can only book appointments within the next 7 days
- The system prevents double-booking the same doctor at the same time slot
- Only one booking per time slot per doctor is allowed

### State Management
- React Context is used instead of Redux for simpler state management at this scale
- Contexts are split by domain (Doctors, Bookings) for modularity

## Known Limitations

**Data & Backend**
- No backend API for bookings - all data is stored locally on the device
- No real-time availability updates or synchronization across devices
- Bookings are lost if app data is cleared

**Scheduling**
- Can only book within the next 7 days
- No support for recurring doctor schedules beyond weekly patterns
- No handling of holidays or exceptions to regular schedules

**User Experience**
- No user authentication or accounts
- No push notifications or appointment reminders
- No timezone conversion - times display in the timezone provided by the API
- Search is limited to doctor names only

**Timezone Handling**
- The API provides timezone info but times are not converted to the user's local timezone
- All times are displayed as provided by the API

## Future Enhancements

### Priority 1: Core Features
- Backend API integration for persistent, cross-device bookings
- User authentication and account management
- Appointment reminders and notifications
- Extended booking window (beyond 7 days)

### Priority 2: Experience Improvements
- Doctor specialties and filtering
- Rating and review system
- Month/calendar view for easier date selection
- Offline mode with sync capability

### Priority 3: Advanced Features
- Multi-language support
- Accessibility improvements (screen readers, high contrast)
- Doctor availability analytics
- Integration with calendar apps (Apple Calendar, Google Calendar)

## Technical Stack

- **React Native** + **Expo** - Cross-platform mobile development
- **TypeScript** - Type safety
- **React Navigation** - Screen and tab navigation
- **AsyncStorage** - Local data persistence
- **Jest** + **React Native Testing Library** - Testing

## Testing

The codebase includes unit tests for:
- Date and time utilities (parsing, slot generation, edge cases)
- Storage service (CRUD operations, conflict prevention)
- API service (data fetching and grouping logic)

Test coverage targets >80% for core business logic.
