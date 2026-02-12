import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { RootStackParamList, MainTabParamList } from '../types/types';
import { DoctorsListScreen } from '../screens/DoctorsListScreen';
import { DoctorDetailScreen } from '../screens/DoctorDetailScreen';
import { BookingConfirmationScreen } from '../screens/BookingConfirmationScreen';
import { MyBookingsScreen } from '../screens/MyBookingsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const MainTabs = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: '#007AFF',
                tabBarInactiveTintColor: '#999',
                headerShown: false,
            }}
        >
            <Tab.Screen
                name="Doctors"
                component={DoctorsListScreen}
                options={{
                    tabBarLabel: 'Doctors',
                    tabBarIcon: ({ color }) => <TabIcon label="D" color={color} />,
                }}
            />
            <Tab.Screen
                name="MyBookings"
                component={MyBookingsScreen}
                options={{
                    tabBarLabel: 'My Bookings',
                    tabBarIcon: ({ color }) => <TabIcon label="B" color={color} />,
                }}
            />
        </Tab.Navigator>
    );
};

const TabIcon: React.FC<{ label: string; color: string }> = ({ label, color }) => (
    <Text style={{ fontSize: 18, fontWeight: '600', color }}>{label}</Text>
);

export const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: {
                        backgroundColor: '#007AFF',
                    },
                    headerTintColor: '#fff',
                    headerTitleStyle: {
                        fontWeight: 'bold',
                    },
                }}
            >
                <Stack.Screen
                    name="MainTabs"
                    component={MainTabs}
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="DoctorDetail"
                    component={DoctorDetailScreen}
                    options={{ title: 'Doctor Details' }}
                />
                <Stack.Screen
                    name="BookingConfirmation"
                    component={BookingConfirmationScreen}
                    options={{ title: 'Confirm Booking' }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
