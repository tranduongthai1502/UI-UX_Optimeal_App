import AsyncStorage from "@react-native-async-storage/async-storage";

export const STORAGE_KEYS = {
  AUTH_TOKEN: "@optimeal/auth_token",
  USER_PROFILE: "@optimeal/user_profile",
  OFFLINE_TICKETS: "@optimeal/offline_tickets",
  DRAFT_BATCH: "@optimeal/draft_batch",
} as const;

export const storage = {
  async getJson<T>(key: string): Promise<T | null> {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  },
  async setJson<T>(key: string, value: T): Promise<void> {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  },
  async remove(key: string): Promise<void> {
    await AsyncStorage.removeItem(key);
  },
};
