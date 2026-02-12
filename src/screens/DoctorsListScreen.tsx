/**
 * Displays a searchable list of available doctors
 * Users can search by doctor name and tap to view availability
 */
import React, { useState } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDoctors } from '../context/DoctorContext';
import { DoctorCard } from '../components/DoctorCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorView } from '../components/ErrorView';
import { RootStackParamList } from '../types/types';

type DoctorsListScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;
};

export const DoctorsListScreen: React.FC<DoctorsListScreenProps> = ({ navigation }) => {
    const { doctors, loading, error, refetch } = useDoctors();
    const [searchQuery, setSearchQuery] = useState('');

    const filteredDoctors = doctors.filter((doctor) =>
        doctor.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (error) {
        return <ErrorView message={error} onRetry={refetch} />;
    }

    if (loading) {
        return <LoadingSpinner message="Loading doctors..." />;
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Find a Doctor</Text>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search doctors..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholderTextColor="#999"
                />
            </View>
            <FlatList
                data={filteredDoctors}
                keyExtractor={(item) => item.name}
                renderItem={({ item }) => (
                    <DoctorCard
                        doctor={item}
                        onPress={() => navigation.navigate('DoctorDetail', { doctor: item })}
                    />
                )}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No doctors found</Text>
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
        marginBottom: 12,
    },
    searchInput: {
        backgroundColor: '#f5f5f5',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        color: '#000',
    },
    listContent: {
        paddingVertical: 8,
    },
    emptyContainer: {
        padding: 40,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
    },
});
