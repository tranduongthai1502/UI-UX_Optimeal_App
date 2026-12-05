import React, { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useDemoStore } from "../demo/store";

export default function RootLayout() {
  useEffect(() => {
    const timer = setInterval(() => {
      const state = useDemoStore.getState();
      if (
        state.tickets.some(
          (t) => t.status === "active" && t.expires <= Date.now(),
        )
      )
        state.expireTickets();
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            animation: "slide_from_right",
            contentStyle: { backgroundColor: "#F8F9FE" },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="auth/[screen]" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="screen/[name]" />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
