/**
 * Displays a specific doctor's availability for the next 7 days
 * Users can select time slots to book an appointment
 */
import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList, TimeSlot, DoctorSchedule } from '../types/types';
import { TimeSlotButton } from '../components/TimeSlotButton';
import { useBookings } from '../context/BookingContext';
import { generateTimeSlots, getNextSevenDays, getDayOfWeek, formatDate } from '../utils/dateUtils';

type DoctorDetailScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'DoctorDetail'>;
    route: RouteProp<RootStackParamList, 'DoctorDetail'>;
};

export const DoctorDetailScreen: React.FC<DoctorDetailScreenProps> = ({ navigation, route }) => {
    const { doctor } = route.params;
    const { checkSlotAvailability } = useBookings();
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
    const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([]);
    const [loading, setLoading] = useState(false);

    const nextSevenDays = getNextSevenDays();

    useEffect(() => {
        loadSlotsForDate(selectedDate);
    }, [selectedDate]);

    const loadSlotsForDate = async (date: Date) => {
        setLoading(true);
        setSelectedSlot(null);

        const dayOfWeek = getDayOfWeek(date);
        const schedules = doctor.schedules.filter((s) => s.day_of_week === dayOfWeek);

        if (schedules.length === 0) {
            setAvailableSlots([]);
            setLoading(false);
            return;
        }

        // Generate all slots for this day
        const allSlots: TimeSlot[] = [];
        schedules.forEach((schedule) => {
            const slots = generateTimeSlots(schedule);
            allSlots.push(...slots);
        });

        // Check availability for each slot
        const slotsWithAvailability = await Promise.all(
            allSlots.map(async (slot) => {
                const isAvailable = await checkSlotAvailability(
                    doctor.name,
                    date.toISOString().split('T')[0],
                    slot.startTime
                );
                return { ...slot, isAvailable };
            })
        );

        setAvailableSlots(slotsWithAvailability);
        setLoading(false);
    };

    const handleSlotPress = (slot: TimeSlot) => {
        if (slot.isAvailable) {
            setSelectedSlot(slot);
        }
    };

    const handleBookAppointment = () => {
        if (selectedSlot) {
            navigation.navigate('BookingConfirmation', {
                doctor,
                dayOfWeek: getDayOfWeek(selectedDate),
                slot: selectedSlot,
            });
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView>
                <View style={styles.header}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{doctor.name.charAt(0)}</Text>
                    </View>
                    <Text style={styles.name}>{doctor.name}</Text>
                    <Text style={styles.timezone}>{doctor.timezone}</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Select Date</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateScroll}>
                        {nextSevenDays.map((date, index) => {
                            const isSelected = date.toDateString() === selectedDate.toDateString();
                            return (
                                <TouchableOpacity
                                    key={index}
                                    style={[styles.dateButton, isSelected && styles.dateButtonSelected]}
                                    onPress={() => setSelectedDate(date)}
                                    activeOpacity={0.7}
                                >
                                    <Text style={[styles.dateDay, isSelected && styles.dateDaySelected]}>
                                        {getDayOfWeek(date).substring(0, 3)}
                                    </Text>
                                    <Text style={[styles.dateNumber, isSelected && styles.dateNumberSelected]}>
                                        {date.getDate()}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </ScrollView>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                        Available Slots - {formatDate(selectedDate)}
                    </Text>
                    {loading ? (
                        <Text style={styles.loadingText}>Loading slots...</Text>
                    ) : availableSlots.length === 0 ? (
                        <View style={styles.emptySlots}>
                            <Text style={styles.emptyText}>No available slots for this day</Text>
                        </View>
                    ) : (
                        <View style={styles.slotsContainer}>
                            {availableSlots.map((slot, index) => (
                                <TimeSlotButton
                                    key={index}
                                    startTime={slot.startTime}
                                    endTime={slot.endTime}
                                    isAvailable={slot.isAvailable}
                                    isSelected={selectedSlot?.startTime === slot.startTime}
                                    onPress={() => handleSlotPress(slot)}
                                />
                            ))}
                        </View>
                    )}
                </View>
            </ScrollView>

            {selectedSlot && (
                <View style={styles.footer}>
                    <TouchableOpacity
                        style={styles.bookButton}
                        onPress={handleBookAppointment}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.bookButtonText}>Book Appointment</Text>
                    </TouchableOpacity>
                </View>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9f9f9',
    },
    header: {
        backgroundColor: '#fff',
        padding: 24,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#007AFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    avatarText: {
        color: '#fff',
        fontSize: 32,
        fontWeight: 'bold',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 4,
    },
    timezone: {
        fontSize: 16,
        color: '#666',
    },
    section: {
        backgroundColor: '#fff',
        marginTop: 12,
        padding: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 12,
    },
    dateScroll: {
        marginHorizontal: -16,
        paddingHorizontal: 16,
    },
    dateButton: {
        backgroundColor: '#f5f5f5',
        borderRadius: 12,
        padding: 12,
        marginRight: 8,
        minWidth: 60,
        alignItems: 'center',
    },
    dateButtonSelected: {
        backgroundColor: '#007AFF',
    },
    dateDay: {
        fontSize: 14,
        color: '#666',
        marginBottom: 4,
    },
    dateDaySelected: {
        color: '#fff',
    },
    dateNumber: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
    },
    dateNumberSelected: {
        color: '#fff',
    },
    loadingText: {
        textAlign: 'center',
        color: '#666',
        padding: 20,
    },
    emptySlots: {
        padding: 40,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
    },
    slotsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -4,
    },
    footer: {
        backgroundColor: '#fff',
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
    },
    bookButton: {
        backgroundColor: '#007AFF',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
    },
    bookButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
