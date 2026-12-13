import React, { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import {
  ArrowRight,
  Check,
  Leaf,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react-native";
import { AppButton } from "../../../shared/components/AppButton";
import { colors, radius, shadows, spacing, typography } from "../../../theme/tokens";

interface SuccessFeedbackViewProps {
  topBadgeText: string;
  title: string;
  description: string;
  ctaTitle: string;
  onPressCta: () => void;
  infoCard: React.ReactNode;
  countdownText?: string;
}

export function SuccessFeedbackView({
  topBadgeText,
  title,
  description,
  ctaTitle,
  onPressCta,
  infoCard,
  countdownText,
}: SuccessFeedbackViewProps) {
  const ringScale = useSharedValue(0.4);
  const ringOpacity = useSharedValue(0);
  const floatOffset = useSharedValue(0);

  useEffect(() => {
    ringScale.value = withSpring(1, { damping: 11, stiffness: 120 });
    ringOpacity.value = withTiming(1, { duration: 400 });
    floatOffset.value = withDelay(
      250,
      withRepeat(
        withSequence(
          withTiming(-6, { duration: 1400 }),
          withTiming(6, { duration: 1400 }),
        ),
        -1,
        true,
      ),
    );
  }, [floatOffset, ringOpacity, ringScale]);

  const checkAnimatedStyle = useAnimatedStyle(() => ({
    opacity: ringOpacity.value,
    transform: [{ scale: ringScale.value }],
  }));

  const floatAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatOffset.value }],
  }));

  return (
    <LinearGradient
      colors={["#E7F6EC", "#FFFFFF", "#FFFDF8"]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safe}>
        <View style={styles.topPill}>
          <View style={styles.topDot} />
          <Text style={styles.topPillText}>{topBadgeText}</Text>
        </View>

        <View style={styles.center}>
          <View style={styles.illustrationZone}>
            <Animated.View style={[styles.sparkleTopLeft, floatAnimatedStyle]}>
              <Star size={14} color={colors.primary} fill={colors.primary} />
            </Animated.View>
            <Animated.View style={[styles.sparkleTopRight, floatAnimatedStyle]}>
              <Sparkles size={16} color={colors.accentOrange} />
            </Animated.View>
            <Animated.View
              style={[styles.sparkleBottomLeft, floatAnimatedStyle]}
            >
              <Leaf size={14} color={colors.primary} />
            </Animated.View>

            <Animated.View style={[styles.outerRing, checkAnimatedStyle]}>
              <View style={styles.innerRing}>
                <View style={styles.checkCircle}>
                  <Check size={34} color={colors.textInverse} strokeWidth={3} />
                </View>
              </View>
            </Animated.View>
          </View>

          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>

          <View style={styles.cardWrap}>{infoCard}</View>

          <View style={styles.ctaWrap}>
            <AppButton
              title={ctaTitle}
              onPress={onPressCta}
              rightIcon={<ArrowRight size={18} color={colors.textInverse} />}
            />
            {countdownText ? (
              <Text style={styles.countdown}>{countdownText}</Text>
            ) : null}
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.securityPill}>
            <ShieldCheck size={15} color={colors.primary} />
            <Text style={styles.securityText}>
              Tài khoản của bạn được bảo mật an toàn 100%
            </Text>
          </View>
          <View style={styles.linksRow}>
            <Pressable hitSlop={6}>
              <Text style={styles.footerLink}>Trung tâm hỗ trợ</Text>
            </Pressable>
            <Text style={styles.footerDot}>•</Text>
            <Pressable hitSlop={6}>
              <Text style={styles.footerLink}>Chính sách bảo mật</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safe: {
    flex: 1,
    paddingHorizontal: spacing["2xl"],
    paddingVertical: spacing.lg,
    justifyContent: "space-between",
  },
  topPill: {
    alignSelf: "flex-end",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
    backgroundColor: "rgba(255,255,255,0.85)",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.primarySoft,
  },
  topDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  topPillText: {
    ...typography.caption,
    fontWeight: "600",
    color: colors.primary,
  },
  center: {
    alignItems: "center",
    gap: spacing.md,
  },
  illustrationZone: {
    width: 150,
    height: 140,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xs,
  },
  sparkleTopLeft: {
    position: "absolute",
    top: 14,
    left: 14,
  },
  sparkleTopRight: {
    position: "absolute",
    top: 12,
    right: 16,
  },
  sparkleBottomLeft: {
    position: "absolute",
    bottom: 18,
    left: 18,
  },
  outerRing: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: "rgba(20, 108, 67, 0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  innerRing: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(20, 108, 67, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  checkCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    ...shadows.floating,
  },
  title: {
    ...typography.h1,
    fontSize: 25,
    color: colors.textPrimary,
    textAlign: "center",
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 21,
    paddingHorizontal: spacing.sm,
  },
  cardWrap: {
    width: "100%",
    marginTop: spacing.sm,
  },
  ctaWrap: {
    width: "100%",
    marginTop: spacing.md,
    gap: spacing.md,
  },
  countdown: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: "center",
  },
  footer: {
    alignItems: "center",
    gap: spacing.sm,
  },
  securityPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  securityText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: "500",
  },
  linksRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  footerLink: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  footerDot: {
    color: colors.textMuted,
  },
});
