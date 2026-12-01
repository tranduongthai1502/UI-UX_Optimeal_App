export type MainTabParamList = {
  HomeTab: undefined;
  MapTab: undefined;
  KitchenAITab: undefined;
  CommunityTab: undefined;
  ProfileTab: undefined;
};

export type RootStackParamList = {
  AuthWelcome: undefined;
  MainTabs: undefined;
  // Thành viên 1..5 thêm các modal / detail stack routes tại đây:
  // BatchDetail: { batchId: string };
  // DigitalTicket: { reservationId: string };
  // HandoverScanner: { mode: 'give' | 'receive' };
  // OfflineUtilities: undefined;
};
