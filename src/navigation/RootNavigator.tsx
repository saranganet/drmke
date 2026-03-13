import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { MainTabNavigator } from './MainTabNavigator';

// Auth Screens
import LandingScreen from '../screens/Auth/LandingScreen';
import OnboardingScreen from '../screens/Auth/OnboardingScreen';

// Sub-screens for Main
import ChatScreen from '../screens/Messages/ChatScreen';
import ReferralScreen from '../screens/Profile/ReferralScreen';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
    const { isAuthenticated } = useAuth();

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {!isAuthenticated ? (
                // Auth Flow
                <Stack.Group>
                    <Stack.Screen name="Landing" component={LandingScreen} />
                    <Stack.Screen name="Onboarding" component={OnboardingScreen} />
                </Stack.Group>
            ) : (
                // Main App Flow
                <Stack.Group>
                    <Stack.Screen name="MainTabs" component={MainTabNavigator} />
                    <Stack.Screen
                        name="Chat"
                        component={ChatScreen}
                        options={{ headerShown: true, headerBackTitle: 'Back' }}
                    />
                    <Stack.Screen
                        name="Referrals"
                        component={ReferralScreen}
                        options={{ headerShown: true, headerTitle: 'Refer & Earn' }}
                    />
                </Stack.Group>
            )}
        </Stack.Navigator>
    );
};
