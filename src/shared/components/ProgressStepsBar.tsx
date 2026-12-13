import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Leaf } from "lucide-react-native";
import { colors, radius, spacing, typography } from "../../theme/tokens";

interface ProgressStepsBarProps {
  stepLabel: string;
  progressPercent: number;
  rightText?: string;
  highlightRightPill?: boolean;
  showLeafIcon?: boolean;
}

export function ProgressStepsBar({
  stepLabel,
  progressPercent,
  rightText,
  highlightRightPill = false,
  showLeafIcon = false,
}: ProgressStepsBarProps) {
  const clamped = Math.max(0, Math.min(100, progressPercent));

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.leftRow}>
          {showLeafIcon && <Leaf size={14} color={colors.primary} />}
          <Text style={styles.stepText}>{stepLabel}</Text>
        </View>
        {rightText ? (
          highlightRightPill ? (
            <View style={styles.rightPill}>
              <Text style={styles.rightPillText}>{rightText}</Text>
            </View>
          ) : (
            <Text style={styles.rightPlain}>{rightText}</Text>
          )
        ) : null}
      </View>

      <View style={styles.track}>
        <View style={[styles.fill, { width: `${clamped}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs + 2,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  leftRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  stepText: {
    ...typography.overline,
    color: colors.primary,
    fontSize: 11.5,
  },
  rightPlain: {
    ...typography.caption,
    fontWeight: "700",
    color: colors.textSecondary,
  },
  rightPill: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  rightPillText: {
    ...typography.caption,
    fontSize: 11,
    fontWeight: "700",
    color: colors.primary,
  },
  track: {
    height: 4,
    borderRadius: radius.full,
    backgroundColor: colors.border,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: radius.full,
    backgroundColor: colors.primary,
  },
});
