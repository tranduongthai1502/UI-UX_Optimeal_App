import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ArrowLeft, Bell, Leaf, User } from "lucide-react-native";
import { colors, radius, spacing, typography } from "../../theme/tokens";

interface AppHeaderProps {
  title: string;
  onBack?: () => void;
  onPressNotification?: () => void;
  onPressProfile?: () => void;
  hasUnreadNotification?: boolean;
}

export function AppHeader({
  title,
  onBack,
  onPressNotification,
  onPressProfile,
  hasUnreadNotification = false,
}: AppHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {onBack ? (
          <Pressable onPress={onBack} style={styles.iconCircle}>
            <ArrowLeft size={20} color={colors.textPrimary} />
          </Pressable>
        ) : (
          <View style={styles.brandBadge}>
            <Leaf size={18} color={colors.textInverse} />
          </View>
        )}
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
      </View>

      <View style={styles.right}>
        {onPressNotification && (
          <Pressable onPress={onPressNotification} style={styles.iconCircle}>
            <Bell size={20} color={colors.textPrimary} />
            {hasUnreadNotification && <View style={styles.unreadDot} />}
          </Pressable>
        )}
        {onPressProfile && (
          <Pressable onPress={onPressProfile} style={styles.profileCircle}>
            <User size={18} color={colors.textInverse} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    flex: 1,
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  brandBadge: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  profileCircle: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  unreadDot: {
    position: "absolute",
    top: 7,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accentOrange,
  },
  title: {
    ...typography.h2,
    color: colors.textPrimary,
    flexShrink: 1,
  },
});
