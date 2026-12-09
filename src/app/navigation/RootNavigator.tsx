import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WelcomeAuthScreen, useAuthStore } from '../../features/auth';
import {
  BatchProgressScreen,
  DigitalTicketScreen,
  ExploreRescuesScreen,
  HandoverErrorScreen,
  HandoverPinScreen,
  HandoverScannerScreen,
  HandoverSuccessScreen,
  ManageBatchScreen,
  NearbyListScreen,
  PinBatchStep1Screen,
  PinBatchStep2Screen,
  PinBatchStep3Screen,
  PinBatchSuccessScreen,
  ReservePickupScreen,
  TurnByTurnScreen,
} from '../../features/map';
import { MainTabNavigator } from './MainTabNavigator';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <>
          <Stack.Screen name="MainTabs" component={MainTabNavigator} />
          <Stack.Screen name="NearbyList" component={NearbyListScreen} />
          <Stack.Screen name="ExploreRescues" component={ExploreRescuesScreen} />
          <Stack.Screen name="PinBatchStep1" component={PinBatchStep1Screen} />
          <Stack.Screen name="PinBatchStep2" component={PinBatchStep2Screen} />
          <Stack.Screen name="PinBatchStep3" component={PinBatchStep3Screen} />
          <Stack.Screen name="PinBatchSuccess" component={PinBatchSuccessScreen} />
          <Stack.Screen name="ManageBatch" component={ManageBatchScreen} />
          <Stack.Screen name="ReservePickup" component={ReservePickupScreen} />
          <Stack.Screen name="DigitalTicket" component={DigitalTicketScreen} />
          <Stack.Screen name="TurnByTurn" component={TurnByTurnScreen} />
          <Stack.Screen name="HandoverScanner" component={HandoverScannerScreen} />
          <Stack.Screen name="HandoverError" component={HandoverErrorScreen} />
          <Stack.Screen name="HandoverPin" component={HandoverPinScreen} />
          <Stack.Screen name="HandoverSuccess" component={HandoverSuccessScreen} />
          <Stack.Screen name="BatchProgress" component={BatchProgressScreen} />
        </>
      ) : (
        <Stack.Screen name="AuthWelcome" component={WelcomeAuthScreen} />
      )}
    </Stack.Navigator>
  );
}
