import type { AuthStackParamList } from "./types";
type Args<K extends keyof AuthStackParamList> =
  undefined extends AuthStackParamList[K]
    ? [name: K, params?: AuthStackParamList[K]]
    : [name: K, params: AuthStackParamList[K]];
export type AuthNavigation = {
  navigate: <K extends keyof AuthStackParamList>(...args: Args<K>) => void;
  replace: <K extends keyof AuthStackParamList>(...args: Args<K>) => void;
  goBack: () => void;
};
export type AuthScreenProps<K extends keyof AuthStackParamList> = {
  navigation: AuthNavigation;
  route: { params: AuthStackParamList[K] };
};
