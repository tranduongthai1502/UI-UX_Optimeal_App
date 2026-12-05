export type AuthStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  LoginSuccess: undefined;
  Register: undefined;
  OtpVerification: {
    flow: "register" | "resetPassword";
    phoneDisplay: string;
  };
  RegisterSuccess: undefined;
  ForgotPassword: undefined;
  CreateNewPassword: undefined;
  ResetPasswordSuccess: undefined;
  RoleSelection: undefined;
  ProfileSetup: undefined;
  Permissions: undefined;
  SetupProcessing: undefined;
};

export type MainTabParamList = {
  HomeTab: undefined;
  MapTab: undefined;
  KitchenAITab: undefined;
  CommunityTab: undefined;
  ProfileTab: undefined;
};

export type RootStackParamList = {
  AuthStack: undefined;
  MainTabs: undefined;
};
