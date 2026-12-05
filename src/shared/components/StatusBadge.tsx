import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing, typography } from "../../theme/tokens";

type BadgeTone =
  "primary" | "warning" | "urgent" | "danger" | "info" | "neutral";

const TONE_MAP: Record<BadgeTone, { bg: string; text: string }> = {
  primary: { bg: colors.primaryLight, text: colors.primary },
  warning: { bg: colors.warningBg, text: colors.warningText },
  urgent: { bg: "#FFEDD5", text: colors.urgent },
  danger: { bg: colors.dangerBg, text: colors.danger },
  info: { bg: colors.infoBg, text: colors.info },
  neutral: { bg: colors.surfaceMuted, text: colors.textSecondary },
};

interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
}

export function StatusBadge({ label, tone = "primary" }: StatusBadgeProps) {
  const palette = TONE_MAP[tone];
  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }]}>
      <Text style={[styles.text, { color: palette.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    alignSelf: "flex-start",
  },
  text: {
    ...typography.caption,
    fontWeight: "700",
  },
});
