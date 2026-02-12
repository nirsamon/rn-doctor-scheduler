/**
 * Displays an available or unavailable time slot for appointment booking
 */
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface TimeSlotProps {
    startTime: string;
    endTime: string;
    isAvailable: boolean;
    isSelected?: boolean;
    onPress: () => void;
}

export const TimeSlotButton: React.FC<TimeSlotProps> = ({
    startTime,
    endTime,
    isAvailable,
    isSelected = false,
    onPress,
}) => {
    return (
        <TouchableOpacity
            style={[
                styles.slot,
                !isAvailable && styles.slotBooked,
                isSelected && styles.slotSelected,
            ]}
            onPress={onPress}
            disabled={!isAvailable}
            activeOpacity={0.7}
        >
            <Text
                style={[
                    styles.slotText,
                    !isAvailable && styles.slotTextBooked,
                    isSelected && styles.slotTextSelected,
                ]}
            >
                {startTime}
            </Text>
            <Text
                style={[
                    styles.slotSubtext,
                    !isAvailable && styles.slotTextBooked,
                    isSelected && styles.slotTextSelected,
                ]}
            >
                {endTime}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    slot: {
        backgroundColor: '#fff',
        borderWidth: 2,
        borderColor: '#007AFF',
        borderRadius: 8,
        padding: 12,
        marginHorizontal: 4,
        marginVertical: 4,
        minWidth: 100,
        alignItems: 'center',
    },
    slotBooked: {
        backgroundColor: '#f5f5f5',
        borderColor: '#ddd',
    },
    slotSelected: {
        backgroundColor: '#007AFF',
        borderColor: '#007AFF',
    },
    slotText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#007AFF',
    },
    slotTextBooked: {
        color: '#999',
    },
    slotTextSelected: {
        color: '#fff',
    },
    slotSubtext: {
        fontSize: 12,
        color: '#007AFF',
        marginTop: 2,
    },
});
