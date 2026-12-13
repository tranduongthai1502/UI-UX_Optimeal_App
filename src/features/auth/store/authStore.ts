import { create } from "zustand";
import type { User, UserRole } from "../../../shared/types/domain";

interface AuthState {
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  showFirstTimeGuide: boolean;
  user: User | null;
  selectedRole: UserRole;
  setRole: (role: UserRole) => void;
  loginMock: (role?: UserRole) => void;
  completeSetup: () => void;
  dismissFirstTimeGuide: () => void;
  reopenFirstTimeGuide: () => void;
  logout: () => void;
}

const DEFAULT_USER: User = {
  id: "u-001",
  fullName: "Nguyễn Văn Minh",
  phone: "0912345456",
  role: "individual",
  level: 5,
  levelTitle: "Người gieo mầm",
  ecoPoints: 2840,
  referralCode: "CK-MINH77",
  stats: {
    kgShared: 142.5,
    rescueCount: 28,
    mealsServed: 650,
    co2SavedKg: 312,
  },
};

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  hasCompletedOnboarding: false,
  showFirstTimeGuide: true,
  user: null,
  selectedRole: "individual",
  setRole: (selectedRole) => set({ selectedRole }),
  loginMock: (role) =>
    set((state) => {
      const nextRole = role ?? state.selectedRole;
      return {
        isAuthenticated: true,
        hasCompletedOnboarding: true,
        selectedRole: nextRole,
        user: { ...DEFAULT_USER, role: nextRole },
      };
    }),
  completeSetup: () =>
    set((state) => ({
      isAuthenticated: true,
      hasCompletedOnboarding: true,
      showFirstTimeGuide: true,
      user: { ...DEFAULT_USER, role: state.selectedRole },
    })),
  dismissFirstTimeGuide: () => set({ showFirstTimeGuide: false }),
  reopenFirstTimeGuide: () => set({ showFirstTimeGuide: true }),
  logout: () =>
    set({
      isAuthenticated: false,
      user: null,
    }),
}));
