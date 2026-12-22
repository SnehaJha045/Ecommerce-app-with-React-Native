import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
    const insets = useSafeAreaInsets();

    return (
        <Tabs
            screenOptions={{
                headerShown: false,

                tabBarActiveTintColor: '#527FCB',
                tabBarInactiveTintColor: '#647A9E',

                tabBarStyle: {
                    backgroundColor: '#FFFFFF',
                    height: 65 + insets.bottom,
                    paddingBottom: insets.bottom + 5,
                    paddingTop: 8,
                    borderTopWidth: 1,
                    borderTopColor: '#D5E3F5',
                },

                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                },
            }}
        >
            <Tabs.Screen
                name="home"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ focused, size }) => (
                        <Ionicons
                            name={focused ? 'home' : 'home-outline'}
                            size={size}
                            color={focused ? '#527FCB' : '#647A9E'}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="explore"
                options={{
                    title: 'Explore',
                    tabBarIcon: ({ focused, size }) => (
                        <Ionicons 
                        name={focused ? 'search' : 'search-outline'} 
                        size={size} 
                        color = {focused ? '#527FCB' : '#647A9E'}/>
                    ),
                }}
            />

            <Tabs.Screen
                name="cart"
                options={{
                    title: 'Cart',
                    tabBarIcon: ({ focused, size }) => (
                        <Ionicons 
                        name={focused ? 'cart' : 'cart-outline'} 
                        size={size} 
                        color = {focused ? '#527FCB' : '#647A9E'}/>
                    ),
                }}
            />

            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ focused, size }) => (
                        <Ionicons 
                        name={focused ? 'person' : 'person-outline'} 
                        size={size} 
                        color = {focused ? '#527FCB' : '#647A9E'}/>
                    
                    ),
                }}
            />
        </Tabs>
    );
}