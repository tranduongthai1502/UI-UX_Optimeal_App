import React, { useEffect } from "react";
import { router, useLocalSearchParams } from "expo-router";
import * as Auth from "../../features/auth";
import { useAuthStore } from "../../features/auth/store/authStore";
import type { AuthNavigation } from "../../navigation/authTypes";
const screens = {
  Splash: Auth.SplashScreen,
  Onboarding: Auth.OnboardingScreen,
  Login: Auth.LoginScreen,
  LoginSuccess: Auth.LoginSuccessScreen,
  Register: Auth.RegisterScreen,
  OtpVerification: Auth.OtpVerificationScreen,
  RegisterSuccess: Auth.RegisterSuccessScreen,
  ForgotPassword: Auth.ForgotPasswordScreen,
  CreateNewPassword: Auth.CreateNewPasswordScreen,
  ResetPasswordSuccess: Auth.ResetPasswordSuccessScreen,
  RoleSelection: Auth.RoleSelectionScreen,
  ProfileSetup: Auth.ProfileSetupScreen,
  Permissions: Auth.PermissionsScreen,
  SetupProcessing: Auth.SetupProcessingScreen,
};
export default function AuthRoute() {
  const params = useLocalSearchParams<{
    screen: string;
    flow?: string;
    phoneDisplay?: string;
  }>();
  const authenticated = useAuthStore((x) => x.isAuthenticated);
  const name = params.screen as keyof typeof screens;
  useEffect(() => {
    if (
      authenticated &&
      !["RoleSelection", "ProfileSetup", "Permissions"].includes(name)
    )
      router.replace("/(tabs)/home");
  }, [authenticated, name]);
  const navigate: AuthNavigation["navigate"] = (...args) => {
    const [screen, values] = args;
    router.push({ pathname: "/auth/[screen]", params: { screen, ...values } });
  };
  const replace: AuthNavigation["replace"] = (...args) => {
    const [screen, values] = args;
    router.replace({
      pathname: "/auth/[screen]",
      params: { screen, ...values },
    });
  };
  const Component = (screens[name] ??
    Auth.LoginScreen) as unknown as React.ComponentType<{
    navigation: AuthNavigation;
    route: { params: { flow: string; phoneDisplay: string } };
  }>;
  return (
    <Component
      navigation={{
        navigate,
        replace,
        goBack: () =>
          router.canGoBack() ? router.back() : router.replace("/auth/Login"),
      }}
      route={{
        params: {
          flow: params.flow ?? "register",
          phoneDisplay: params.phoneDisplay ?? "",
        },
      }}
    />
  );
}
