import React, { useEffect } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { SplashScreen } from '../../features/auth/screens/SplashScreen';
import { OnboardingScreen } from '../../features/auth/screens/OnboardingScreen';
import { LoginScreen } from '../../features/auth/screens/LoginScreen';
import { LoginSuccessScreen } from '../../features/auth/screens/LoginSuccessScreen';
import { RegisterScreen } from '../../features/auth/screens/RegisterScreen';
import { OtpVerificationScreen } from '../../features/auth/screens/OtpVerificationScreen';
import { RegisterSuccessScreen } from '../../features/auth/screens/RegisterSuccessScreen';
import { ForgotPasswordScreen } from '../../features/auth/screens/ForgotPasswordScreen';
import { CreateNewPasswordScreen } from '../../features/auth/screens/CreateNewPasswordScreen';
import { ResetPasswordSuccessScreen } from '../../features/auth/screens/ResetPasswordSuccessScreen';
import { RoleSelectionScreen } from '../../features/auth/screens/RoleSelectionScreen';
import { ProfileSetupScreen } from '../../features/auth/screens/ProfileSetupScreen';
import { PermissionsScreen } from '../../features/auth/screens/PermissionsScreen';
import { SetupProcessingScreen } from '../../features/auth/screens/SetupProcessingScreen';
import { useAuthStore } from "../../features/auth/store/authStore";
import type { AuthNavigation } from "../../navigation/authTypes";
const screens = {
  Splash: SplashScreen,
  Onboarding: OnboardingScreen,
  Login: LoginScreen,
  LoginSuccess: LoginSuccessScreen,
  Register: RegisterScreen,
  OtpVerification: OtpVerificationScreen,
  RegisterSuccess: RegisterSuccessScreen,
  ForgotPassword: ForgotPasswordScreen,
  CreateNewPassword: CreateNewPasswordScreen,
  ResetPasswordSuccess: ResetPasswordSuccessScreen,
  RoleSelection: RoleSelectionScreen,
  ProfileSetup: ProfileSetupScreen,
  Permissions: PermissionsScreen,
  SetupProcessing: SetupProcessingScreen,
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
    LoginScreen) as unknown as React.ComponentType<{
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
