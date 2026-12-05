import React from "react";
import { Redirect } from "expo-router";
import { useAuthStore } from "../features/auth/store/authStore";
export default function Index() {
  const authenticated = useAuthStore((s) => s.isAuthenticated);
  return <Redirect href={authenticated ? "/(tabs)/home" : "/auth/Splash"} />;
}
