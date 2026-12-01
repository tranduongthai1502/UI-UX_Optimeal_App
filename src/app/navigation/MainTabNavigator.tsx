import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CookingPot, HandHeart, Home, Map, User } from 'lucide-react-native';
import { HomeDashboardScreen, CommunityFeedScreen } from '../../features/home';
import { FoodMapScreen } from '../../features/map';
import { KitchenDashboardScreen } from '../../features/kitchen-ai';
import { ProfileScreen } from '../../features/profile';
import { colors } from '../../theme';
import { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarActiveBackgroundColor: colors.primaryLight,
        tabBarStyle: {
          height: 68,
          paddingTop: 6,
          paddingBottom: 10,
          paddingHorizontal: 8,
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        tabBarItemStyle: {
          borderRadius: 12,
          marginHorizontal: 2,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeDashboardScreen}
        options={{
          tabBarLabel: 'Trang chủ',
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="MapTab"
        component={FoodMapScreen}
        options={{
          tabBarLabel: 'Bản đồ',
          tabBarIcon: ({ color, size }) => <Map color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="KitchenAITab"
        component={KitchenDashboardScreen}
        options={{
          tabBarLabel: 'Bếp AI',
          tabBarIcon: ({ color, size }) => <CookingPot color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="CommunityTab"
        component={CommunityFeedScreen}
        options={{
          tabBarLabel: 'Cộng đồng',
          tabBarIcon: ({ color, size }) => <HandHeart color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Hồ sơ',
          tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  );
}
