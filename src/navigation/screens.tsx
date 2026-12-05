import React from "react";
import { useLocalSearchParams } from "expo-router";
import * as Map from "../features/map/screens/MapFlows";
import * as Kitchen from "../features/kitchen-ai/screens/KitchenFlows";
import * as Profile from "../features/profile/screens/ProfileFlows";
import {
  Dashboard,
  Community,
  Notifications,
} from "../features/home/screens/Dashboard";
import { HomeDashboardScreen } from "../features/home/screens/HomeDashboardScreen";
import { useDemoStore } from "../demo/store";
import { screenCatalog } from "./catalog";
import { MenuRow, Page, go } from "../ui/kit";

export const screens: Record<string, React.ComponentType> = {
  home: Dashboard,
  community: Community,
  notifications: Notifications,
  "empty-home": HomeDashboardScreen,
  map: Map.MapScreen,
  nearby: () => <Map.MapScreen list />,
  list: () => <Map.MapScreen list />,
  cluster: () => <Map.MapScreen list cluster />,
  "empty-map": () => <Map.MapScreen empty />,
  batch: Map.BatchDetail,
  pin: Map.PinFlow,
  published: Map.Published,
  "edit-batch": Map.EditBatch,
  reserve: Map.Reserve,
  ticket: Map.TicketScreen,
  directions: Map.Directions,
  scanner: Map.Scanner,
  "scan-error": () => <Map.Scanner error />,
  "pin-code": () => <Map.Scanner pin />,
  receipt: Map.Receipt,
  "batch-history": Map.BatchHistory,
  filters: Map.FilterScreen,
  kitchen: Kitchen.KitchenHome,
  inventory: Kitchen.Inventory,
  "empty-inventory": () => <Kitchen.Inventory empty />,
  ingredient: Kitchen.IngredientForm,
  "scan-ingredient": Kitchen.ScanIngredient,
  "scan-wait": () => <Kitchen.ScanIngredient waiting />,
  expiring: () => <Kitchen.Inventory expiring />,
  "menu-options": Kitchen.MenuOptions,
  analyzing: Kitchen.Analysis,
  insufficient: () => <Kitchen.Analysis insufficient />,
  suggestions: Kitchen.Suggestions,
  recipe: Kitchen.RecipeDetail,
  "ingredient-check": Kitchen.IngredientCheck,
  substitutes: () => <Kitchen.IngredientCheck substitutes />,
  cooking: Kitchen.Cooking,
  "cooking-complete": Kitchen.CookingComplete,
  "manual-menu": Kitchen.ManualMenu,
  "menu-history": Kitchen.MenuHistory,
  "share-menu": Kitchen.ShareMenu,
  "rate-menu": Kitchen.RateMenu,
  "ai-settings": Kitchen.AISettings,
  "kitchen-stats": Kitchen.KitchenStats,
  profile: Profile.ProfileHome,
  leaderboard: Profile.Leaderboard,
  badges: Profile.Badges,
  account: Profile.Account,
  help: Profile.Help,
  "support-chat": Profile.SupportChat,
  "my-batches": Profile.MyBatches,
  distribution: Profile.Distribution,
  report: Profile.Report,
  activity: Profile.Activity,
  impact: Profile.Impact,
  "whats-new": Profile.WhatsNew,
  offline: Profile.Offline,
  legal: Profile.Legal,
};
export default function FeatureRoute() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const Component = screens[name];
  return Component ? <Component /> : <Map.Missing />;
}
export function ScreenGallery() {
  const firstTicket = useDemoStore((x) => x.tickets[0]);
  return (
    <Page title="Kiểm tra giao diện">
      {screenCatalog.map(([code, name, title]) => (
        <MenuRow
          key={code}
          emoji="📱"
          title={`${code} · ${title}`}
          onPress={() =>
            go(name, {
              id: [
                "ticket",
                "scanner",
                "pin-code",
                "receipt",
                "scan-error",
              ].includes(name)
                ? (firstTicket?.id ?? "demo")
                : name.includes("recipe")
                  ? "r1"
                  : "b1",
            })
          }
        />
      ))}
    </Page>
  );
}
