import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { ChevronLeft, User } from "lucide-react-native";
import { colors, radius, spacing, typography } from "../../../theme/tokens";

interface AuthTopBarProps {
  title: string;
  onBack?: () => void;
  rightVariant?: "logo" | "profile" | "quad" | "none";
}

export function AuthTopBar({
  title,
  onBack,
  rightVariant = "logo",
}: AuthTopBarProps) {
  return (
    <View style={styles.bar}>
      <View style={styles.side}>
        {onBack ? (
          <Pressable onPress={onBack} style={styles.backBtn} hitSlop={10}>
            <ChevronLeft size={22} color={colors.textPrimary} />
          </Pressable>
        ) : null}
      </View>

      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>

      <View style={[styles.side, styles.sideRight]}>
        {rightVariant === "logo" && (
          <View style={styles.logoRing}>
            <Image
              source={require("../../../../assets/optimeal-logo.png")}
              style={styles.logoImg}
              resizeMode="contain"
            />
          </View>
        )}
        {rightVariant === "profile" && (
          <View style={styles.profileCircle}>
            <User size={18} color={colors.textInverse} />
          </View>
        )}
        {rightVariant === "quad" && (
          <View style={styles.quadBadge}>
            <View
              style={[styles.quadCell, { backgroundColor: colors.primary }]}
            />
            <View
              style={[
                styles.quadCell,
                { backgroundColor: colors.accentOrange },
              ]}
            />
            <View style={[styles.quadCell, { backgroundColor: "#60A5FA" }]} />
            <View
              style={[styles.quadCell, { backgroundColor: colors.danger }]}
            />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 52,
    paddingHorizontal: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  side: {
    width: 40,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  sideRight: {
    alignItems: "flex-end",
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    flex: 1,
    textAlign: "center",
    ...typography.h3,
    fontSize: 16.5,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  logoRing: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  logoImg: {
    width: 24,
    height: 24,
  },
  profileCircle: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  quadBadge: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceMuted,
    padding: 6,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  quadCell: {
    width: 8,
    height: 8,
    borderRadius: 2,
  },
});
