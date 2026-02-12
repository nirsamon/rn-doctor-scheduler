export interface DoctorSchedule {
  name: string;
  timezone: string;
  day_of_week: string;
  available_at: string;
  available_until: string;
}

export interface Doctor {
  name: string;
  timezone: string;
  schedules: DoctorSchedule[];
}

export interface TimeSlot {
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

export interface DaySchedule {
  dayOfWeek: string;
  slots: TimeSlot[];
}

export interface Booking {
  id: string;
  doctorName: string;
  date: string; // ISO date string
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  createdAt: string;
}

export type RootStackParamList = {
  MainTabs: undefined;
  DoctorDetail: { doctor: Doctor };
  BookingConfirmation: {
    doctor: Doctor;
    dayOfWeek: string;
    slot: TimeSlot;
  };
};

export type MainTabParamList = {
  Doctors: undefined;
  MyBookings: undefined;
};
