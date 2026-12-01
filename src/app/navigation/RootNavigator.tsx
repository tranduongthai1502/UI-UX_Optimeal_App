import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WelcomeAuthScreen, useAuthStore } from '../../features/auth';
import { MainTabNavigator } from './MainTabNavigator';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <Stack.Screen name="MainTabs" component={MainTabNavigator} />
      ) : (
        <Stack.Screen name="AuthWelcome" component={WelcomeAuthScreen} />
      )}
    </Stack.Navigator>
  );
}
