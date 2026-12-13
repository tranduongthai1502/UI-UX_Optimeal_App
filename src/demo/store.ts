import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { convertQuantity } from "./quantity";
import { Batch, Ticket, StockItem, Recipe, initialBatches, initialStock } from "./data";

type ManualMenu = {
  id: string;
  title: string;
  ingredients: string;
  notes: string;
  meal: string;
  servings: number;
};
type DemoState = {
  generatedRecipes: Recipe[];
  saveGeneratedRecipes: (recipes: Recipe[]) => void;
  manualMenus: ManualMenu[];
  saveManualMenu: (menu: ManualMenu) => void;
  batches: Batch[];
  stock: StockItem[];
  tickets: Ticket[];
  cooked: string[];
  likes: string[];
  saved: string[];
  points: number;
  servings: number;
  notifications: boolean;
  offline: boolean;
  distributionOpen: boolean;
  profileName: string;
  reports: string[];
  ratings: Record<string, number>;
  aiPriority: string;
  setAiPriority: (value: string) => void;
  expireTickets: () => void;
  addBatch: (batch: Batch) => void;
  updateBatch: (id: string, changes: Partial<Batch>) => void;
  reserve: (
    batchId: string,
    quantity: number,
    slot: string,
  ) => Ticket | undefined;
  cancel: (id: string) => void;
  handover: (id: string, pin: string) => boolean;
  saveStock: (item: StockItem) => void;
  deleteStock: (id: string) => void;
  finishCooking: (
    id: string,
    needs: { name: string; amount: number; unit: string }[],
  ) => boolean;
  toggleLike: (id: string) => void;
  toggleSave: (id: string) => void;
  setServings: (n: number) => void;
  setOffline: (v: boolean) => void;
  setNotifications: (v: boolean) => void;
  setDistributionOpen: (v: boolean) => void;
  setProfileName: (v: string) => void;
  addReport: (text: string) => void;
  rate: (id: string, rating: number) => void;
  reset: () => void;
};
const seed = () => ({
  generatedRecipes: [] as Recipe[],
  manualMenus: [] as ManualMenu[],
  batches: initialBatches.map((x) => ({ ...x })),
  stock: initialStock.map((x) => ({ ...x })),
  tickets: [] as Ticket[],
  cooked: [] as string[],
  likes: [] as string[],
  saved: [] as string[],
  points: 2840,
  servings: 50,
  notifications: true,
  offline: false,
  distributionOpen: true,
  profileName: "Nguyễn Văn Minh",
  reports: [] as string[],
  ratings: {} as Record<string, number>,
  aiPriority: "Hết hạn gần nhất",
});
export const useDemoStore = create<DemoState>()(
  persist(
    (set, get) => ({
      ...seed(),
      saveGeneratedRecipes: (recipes) =>
        set((s) => ({ generatedRecipes: [...recipes, ...s.generatedRecipes].slice(0, 30) })),
      saveManualMenu: (menu) =>
        set((s) => ({ manualMenus: [menu, ...s.manualMenus] })),
      setAiPriority: (aiPriority) => set({ aiPriority }),
      expireTickets: () =>
        set((s) => {
          const expired = s.tickets.filter(
            (t) => t.status === "active" && t.expires <= Date.now(),
          );
          if (!expired.length) return s;
          return {
            tickets: s.tickets.map((t) =>
              expired.some((e) => e.id === t.id)
                ? { ...t, status: "expired" as const }
                : t,
            ),
            batches: s.batches.map((b) => ({
              ...b,
              remaining: Math.min(
                b.total,
                b.remaining +
                  expired
                    .filter((t) => t.batchId === b.id)
                    .reduce((n, t) => n + t.quantity, 0),
              ),
            })),
          };
        }),
      addBatch: (batch) => set((s) => ({ batches: [batch, ...s.batches] })),
      updateBatch: (id, changes) =>
        set((s) => ({
          batches: s.batches.map((b) =>
            b.id === id ? { ...b, ...changes } : b,
          ),
        })),
      reserve: (batchId, quantity, slot) => {
        get().expireTickets();
        const b = get().batches.find((x) => x.id === batchId);
        if (
          !b ||
          b.closed ||
          !Number.isInteger(quantity) ||
          quantity < 1 ||
          quantity > 2 ||
          quantity > b.remaining
        )
          return;
        if (
          get().tickets.some(
            (t) =>
              t.batchId === batchId &&
              t.status === "active" &&
              t.expires > Date.now(),
          )
        )
          return;
        const id = `FD-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        const ticket: Ticket = {
          id,
          batchId,
          quantity,
          slot,
          pin: String(Math.floor(1000 + Math.random() * 9000)),
          expires: Date.now() + 40 * 60000,
          status: "active",
        };
        set((s) => ({
          tickets: [ticket, ...s.tickets],
          batches: s.batches.map((x) =>
            x.id === batchId ? { ...x, remaining: x.remaining - quantity } : x,
          ),
        }));
        return ticket;
      },
      cancel: (id) =>
        set((s) => {
          const t = s.tickets.find((x) => x.id === id && x.status === "active");
          if (!t) return s;
          return {
            tickets: s.tickets.map((x) =>
              x.id === id ? { ...x, status: "cancelled" as const } : x,
            ),
            batches: s.batches.map((b) =>
              b.id === t.batchId
                ? {
                    ...b,
                    remaining: Math.min(b.total, b.remaining + t.quantity),
                  }
                : b,
            ),
          };
        }),
      handover: (id, pin) => {
        const t = get().tickets.find((x) => x.id === id);
        if (
          !t ||
          t.status !== "active" ||
          t.expires <= Date.now() ||
          pin !== t.pin
        )
          return false;
        set((s) => ({
          tickets: s.tickets.map((x) =>
            x.id === id ? { ...x, status: "done", receivedAt: Date.now() } : x,
          ),
          points: s.points + 25,
        }));
        return true;
      },
      saveStock: (item) =>
        set((s) => ({
          stock: s.stock.some((x) => x.id === item.id)
            ? s.stock.map((x) => (x.id === item.id ? item : x))
            : [item, ...s.stock],
        })),
      deleteStock: (id) =>
        set((s) => ({ stock: s.stock.filter((x) => x.id !== id) })),
      finishCooking: (id, needs) => {
        const s = get();
        if (s.cooked.includes(id)) return false;
        const remaining = new Map(s.stock.map((item) => [item.id, item.quantity]));
        for (const need of needs) {
          if (!Number.isFinite(need.amount) || need.amount <= 0) return false;
          let required = need.amount;
          const matches = s.stock
            .filter((item) => item.name.toLowerCase() === need.name.toLowerCase())
            .sort((a, b) => a.days - b.days);
          for (const item of matches) {
            const available = convertQuantity(remaining.get(item.id) ?? 0, item.unit, need.unit);
            if (!Number.isFinite(available)) continue;
            const used = Math.min(required, available);
            remaining.set(item.id, Math.max(0, (remaining.get(item.id) ?? 0) - convertQuantity(used, need.unit, item.unit)));
            required -= used;
            if (required <= 0.000001) break;
          }
          if (required > 0.000001) return false;
        }
        set({
          stock: s.stock.map((x) => ({
            ...x,
            quantity: Math.max(0, Number((remaining.get(x.id) ?? x.quantity).toFixed(4))),
          })),
          cooked: [id, ...s.cooked],
          points: s.points + 50,
        });
        return true;
      },
      toggleLike: (id) =>
        set((s) => ({
          likes: s.likes.includes(id)
            ? s.likes.filter((x) => x !== id)
            : [...s.likes, id],
        })),
      toggleSave: (id) =>
        set((s) => ({
          saved: s.saved.includes(id)
            ? s.saved.filter((x) => x !== id)
            : [...s.saved, id],
        })),
      setServings: (servings) => set({ servings }),
      setOffline: (offline) => set({ offline }),
      setNotifications: (notifications) => set({ notifications }),
      setDistributionOpen: (distributionOpen) => set({ distributionOpen }),
      setProfileName: (profileName) => set({ profileName }),
      addReport: (text) => set((s) => ({ reports: [text, ...s.reports] })),
      rate: (id, rating) =>
        set((s) => ({ ratings: { ...s.ratings, [id]: rating } })),
      reset: () => set(seed()),
    }),
    {
      name: "optimeal-demo-v2",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ offline, ...state }) => state,
    },
  ),
);
