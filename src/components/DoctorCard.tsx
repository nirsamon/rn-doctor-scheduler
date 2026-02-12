/**
 * Card component displaying doctor information and availability summary
 */
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Doctor } from '../types/types';

interface DoctorCardProps {
    doctor: Doctor;
    onPress: () => void;
}

export const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, onPress }) => {
    const scheduleCount = doctor.schedules.length;
    const days = [...new Set(doctor.schedules.map((s) => s.day_of_week))];

    return (
        <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.header}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{doctor.name.charAt(0)}</Text>
                </View>
                <View style={styles.info}>
                    <Text style={styles.name}>{doctor.name}</Text>
                    <Text style={styles.timezone}>{doctor.timezone}</Text>
                </View>
            </View>
            <View style={styles.footer}>
                <Text style={styles.availability}>
                    Available {days.length} {days.length === 1 ? 'day' : 'days'} • {scheduleCount} {scheduleCount === 1 ? 'slot' : 'slots'}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginHorizontal: 16,
        marginVertical: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    header: {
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
    info: {
        flex: 1,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 4,
    },
    timezone: {
        fontSize: 14,
        color: '#666',
    },
    footer: {
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        paddingTop: 12,
    },
    availability: {
        fontSize: 14,
        color: '#007AFF',
        fontWeight: '500',
    },
});
