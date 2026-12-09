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

  // Module 3: Bản đồ & Cứu trợ thực phẩm (03.01 - 03.20)
  NearbyList: undefined;
  ExploreRescues: undefined;
  PinBatchStep1: undefined;
  PinBatchStep2: undefined;
  PinBatchStep3: undefined;
  PinBatchSuccess: { batchId: string };
  ManageBatch: { batchId: string };
  ReservePickup: { batchId: string };
  DigitalTicket: { reservationId: string };
  TurnByTurn: { batchId: string };
  HandoverScanner: { mode: 'give' | 'receive' };
  HandoverError: undefined;
  HandoverPin: undefined;
  HandoverSuccess: { handshakeCode: string; batchId: string };
  BatchProgress: { batchId: string };
};
