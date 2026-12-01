import { create } from 'zustand';
import { User, UserRole } from '../../../shared/types';

interface AuthState {
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  user: User | null;
  selectedRole: UserRole;
  setRole: (role: UserRole) => void;
  loginMock: (role?: UserRole) => void;
  logout: () => void;
}

const DEFAULT_USER: User = {
  id: 'u-001',
  fullName: 'Nguyễn Văn Minh',
  phone: '0912345456',
  role: 'charity_kitchen',
  level: 5,
  levelTitle: 'Người gieo mầm',
  ecoPoints: 2840,
  referralCode: 'CK-MINH77',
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
  user: null,
  selectedRole: 'individual',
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
  logout: () =>
    set({
      isAuthenticated: false,
      user: null,
    }),
}));
