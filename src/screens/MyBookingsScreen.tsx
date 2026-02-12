/**
 * Displays user's booked appointments
 * Allows users to cancel existing appointments
 */
import React from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useBookings } from '../context/BookingContext';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Booking } from '../types/types';

export const MyBookingsScreen: React.FC = () => {
    const { bookings, loading, removeBooking } = useBookings();

    const handleCancelBooking = (booking: Booking) => {
        Alert.alert(
            'Cancel Appointment',
            `Are you sure you want to cancel your appointment with ${booking.doctorName}?`,
            [
                { text: 'No', style: 'cancel' },
                {
                    text: 'Yes, Cancel',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await removeBooking(booking.id);
                            Alert.alert('Success', 'Appointment cancelled successfully');
                        } catch (error) {
                            Alert.alert('Error', 'Failed to cancel appointment');
                        }
                    },
                },
            ]
        );
    };

    const renderBookingCard = ({ item }: { item: Booking }) => {
        const bookingDate = new Date(item.date);
        const isPast = bookingDate < new Date();

        return (
            <View style={[styles.card, isPast && styles.cardPast]}>
                <View style={styles.cardHeader}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{item.doctorName.charAt(0)}</Text>
                    </View>
                    <View style={styles.cardInfo}>
                        <Text style={styles.doctorName}>{item.doctorName}</Text>
                        <Text style={styles.dateText}>
                            {item.dayOfWeek}, {bookingDate.toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                            })}
                        </Text>
                    </View>
                </View>

                <View style={styles.cardBody}>
                    <View style={styles.timeContainer}>
                        <Text style={styles.timeLabel}>Time</Text>
                        <Text style={styles.timeValue}>
                            {item.startTime} - {item.endTime}
                        </Text>
                    </View>

                    {!isPast && (
                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={() => handleCancelBooking(item)}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.cancelButtonText}>Cancel</Text>
                        </TouchableOpacity>
                    )}

                    {isPast && (
                        <View style={styles.pastBadge}>
                            <Text style={styles.pastBadgeText}>Past</Text>
                        </View>
                    )}
                </View>
            </View>
        );
    };

    if (loading) {
        return <LoadingSpinner message="Loading bookings..." />;
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>My Appointments</Text>
                <Text style={styles.subtitle}>
                    {bookings.length} {bookings.length === 1 ? 'appointment' : 'appointments'}
                </Text>
            </View>

            <FlatList
                data={bookings}
                keyExtractor={(item) => item.id}
                renderItem={renderBookingCard}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyTitle}>No Appointments</Text>
                        <Text style={styles.emptyText}>
                            You haven't booked any appointments yet.
                        </Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9f9f9',
    },
    header: {
        padding: 16,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
    },
    listContent: {
        padding: 16,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardPast: {
        opacity: 0.6,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#007AFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    avatarText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    cardInfo: {
        flex: 1,
    },
    doctorName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 4,
    },
    dateText: {
        fontSize: 14,
        color: '#666',
    },
    cardBody: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        paddingTop: 12,
    },
    timeContainer: {
        flex: 1,
    },
    timeLabel: {
        fontSize: 12,
        color: '#999',
        marginBottom: 4,
    },
    timeValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#007AFF',
    },
    cancelButton: {
        backgroundColor: '#FF3B30',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    cancelButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
    },
    pastBadge: {
        backgroundColor: '#f0f0f0',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    pastBadgeText: {
        color: '#999',
        fontSize: 12,
        fontWeight: 'bold',
    },
    emptyContainer: {
        alignItems: 'center',
        paddingTop: 60,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 8,
    },
    emptyText: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
    },
});
