export type UserRole = "individual" | "merchant" | "charity_kitchen";

export interface UserImpactStats {
  kgShared: number;
  rescueCount: number;
  mealsServed: number;
  co2SavedKg: number;
}

export interface User {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  avatarUrl?: string;
  role: UserRole;
  level: number;
  levelTitle: string;
  ecoPoints: number;
  referralCode: string;
  stats: UserImpactStats;
}

export type FoodCategory =
  "produce" | "cooked_meal" | "dry_goods" | "fresh_raw";
export type BatchUnit = "suat" | "phan" | "kg" | "thung";
export type BatchStatus = "open" | "completed" | "closed" | "expired";

export interface FoodBatch {
  id: string;
  ownerId: string;
  ownerName: string;
  ownerRole: UserRole;
  title: string;
  description: string;
  category: FoodCategory;
  quantityTotal: number;
  quantityRemaining: number;
  unit: BatchUnit;
  priceVnd: number;
  images: string[];
  latitude: number;
  longitude: number;
  address: string;
  district: string;
  pickupDate: string;
  pickupStartTime: string;
  pickupEndTime: string;
  isUrgent24h: boolean;
  storageNotes?: string;
  status: BatchStatus;
}

export type ReservationStatus =
  "active" | "handed_over" | "cancelled" | "expired";

export interface Reservation {
  id: string;
  ticketCode: string;
  batchId: string;
  receiverId: string;
  quantity: number;
  pickupSlot: string;
  qrPayload: string;
  pinCode: string;
  expiresAt: string;
  status: ReservationStatus;
  handshakeCode?: string;
  handedOverAt?: string;
}

export interface Ingredient {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  expiryDate: string;
  isExpiringSoon24h: boolean;
  source: "manual" | "ai_scan" | "batch_rescue";
}

export interface RecipeStep {
  order: number;
  title: string;
  description: string;
  timerSeconds?: number;
}

export interface Recipe {
  id: string;
  title: string;
  servings: number;
  prepTimeMinutes: number;
  tags: string[];
  steps: RecipeStep[];
  foodSafetyNotes: string[];
  allergens: string[];
}
