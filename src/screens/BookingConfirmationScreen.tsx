/**
 * Confirmation screen for finalizing an appointment booking
 * Displays appointment details and allows user to confirm or cancel
 */
import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList, Booking } from '../types/types';
import { useBookings } from '../context/BookingContext';

type BookingConfirmationScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'BookingConfirmation'>;
    route: RouteProp<RootStackParamList, 'BookingConfirmation'>;
};

export const BookingConfirmationScreen: React.FC<BookingConfirmationScreenProps> = ({
    navigation,
    route,
}) => {
    const { doctor, dayOfWeek, slot } = route.params;
    const { addBooking } = useBookings();
    const [isBooking, setIsBooking] = useState(false);

    const handleConfirmBooking = async () => {
        try {
            setIsBooking(true);

            // Find the next occurrence of this day of week
            const today = new Date();
            const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            const targetDay = daysOfWeek.indexOf(dayOfWeek);
            const currentDay = today.getDay();

            let daysUntilTarget = targetDay - currentDay;
            if (daysUntilTarget < 0) {
                daysUntilTarget += 7;
            }

            const appointmentDate = new Date(today);
            appointmentDate.setDate(today.getDate() + daysUntilTarget);

            const booking: Booking = {
                id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                doctorName: doctor.name,
                date: appointmentDate.toISOString().split('T')[0],
                dayOfWeek,
                startTime: slot.startTime,
                endTime: slot.endTime,
                createdAt: new Date().toISOString(),
            };

            await addBooking(booking);

            Alert.alert(
                'Success!',
                'Your appointment has been booked successfully.',
                [
                    {
                        text: 'View My Bookings',
                        onPress: () => {
                            navigation.reset({
                                index: 0,
                                routes: [{ name: 'MainTabs' }],
                            });
                            // Navigate to MyBookings tab would require tab navigation reference
                        },
                    },
                    {
                        text: 'OK',
                        onPress: () => {
                            navigation.reset({
                                index: 0,
                                routes: [{ name: 'MainTabs' }],
                            });
                        },
                    },
                ]
            );
        } catch (error) {
            Alert.alert('Error', error instanceof Error ? error.message : 'Failed to book appointment');
        } finally {
            setIsBooking(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>Confirm Appointment</Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.row}>
                        <Text style={styles.label}>Doctor</Text>
                        <Text style={styles.value}>{doctor.name}</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.row}>
                        <Text style={styles.label}>Day</Text>
                        <Text style={styles.value}>{dayOfWeek}</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.row}>
                        <Text style={styles.label}>Time</Text>
                        <Text style={styles.value}>
                            {slot.startTime} - {slot.endTime}
                        </Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.row}>
                        <Text style={styles.label}>Duration</Text>
                        <Text style={styles.value}>30 minutes</Text>
                    </View>
                </View>

                <View style={styles.infoBox}>
                    <Text style={styles.infoText}>
                        Your appointment will be saved locally on this device.
                    </Text>
                </View>
            </View>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}
                >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.confirmButton, isBooking && styles.confirmButtonDisabled]}
                    onPress={handleConfirmBooking}
                    disabled={isBooking}
                    activeOpacity={0.8}
                >
                    <Text style={styles.confirmButtonText}>
                        {isBooking ? 'Booking...' : 'Confirm Booking'}
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9f9f9',
    },
    content: {
        flex: 1,
        padding: 16,
    },
    header: {
        alignItems: 'center',
        marginVertical: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    label: {
        fontSize: 16,
        color: '#666',
    },
    value: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    },
    divider: {
        height: 1,
        backgroundColor: '#f0f0f0',
    },
    infoBox: {
        backgroundColor: '#E3F2FD',
        borderRadius: 8,
        padding: 16,
        marginTop: 20,
    },
    infoText: {
        fontSize: 14,
        color: '#1976D2',
    },
    footer: {
        flexDirection: 'row',
        padding: 16,
    },
    cancelButton: {
        flex: 1,
        backgroundColor: '#fff',
        borderWidth: 2,
        borderColor: '#007AFF',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
    },
    cancelButtonText: {
        color: '#007AFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    confirmButton: {
        flex: 1,
        backgroundColor: '#007AFF',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        marginLeft: 12,
    },
    confirmButtonDisabled: {
        backgroundColor: '#999',
    },
    confirmButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
