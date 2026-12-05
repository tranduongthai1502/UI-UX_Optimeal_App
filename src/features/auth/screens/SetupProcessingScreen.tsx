import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle } from "react-native-svg";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import {
  Apple,
  Croissant,
  Flame,
  HandHeart,
  Leaf,
  MapPin,
  Recycle,
  RefreshCw,
  UtensilsCrossed,
} from "lucide-react-native";
import { colors, radius, shadows, spacing, typography } from "../../../theme";
import { useAuthStore } from "../store/authStore";

const STATUS_MESSAGES = [
  "Tùy chỉnh giỏ hàng Surprise Bag theo khẩu vị...",
  "Định vị 14 điểm sẻ chia thực phẩm quanh bạn...",
  "Đồng bộ hóa trợ lý Bếp ăn & hồ sơ cộng đồng...",
];

/**
 * 01.15 · Thiết lập trải nghiệm · Đang xử lý
 */
export function SetupProcessingScreen() {
  const completeSetup = useAuthStore((s) => s.completeSetup);
  const [percent, setPercent] = useState(18);
  const statusIndex = percent >= 80 ? 2 : percent > 45 ? 1 : 0;

  const orbitRotate = useSharedValue(0);

  useEffect(() => {
    orbitRotate.value = withRepeat(
      withTiming(360, { duration: 4800, easing: Easing.linear }),
      -1,
      false,
    );

    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + 7);
      });
    }, 160);

    return () => clearInterval(interval);
  }, [orbitRotate]);

  useEffect(() => {
    if (percent >= 100) {
      const doneTimer = setTimeout(() => {
        completeSetup();
      }, 450);
      return () => clearTimeout(doneTimer);
    }
  }, [percent, completeSetup]);

  const orbitStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${orbitRotate.value}deg` }],
  }));

  const circumference = 2 * Math.PI * 86;
  const strokeDashoffset = circumference - (circumference * percent) / 100;

  return (
    <SafeAreaView style={styles.safe}>
      {/* Top Badge */}
      <View style={styles.topArea}>
        <View style={styles.handleBar} />
        <View style={styles.networkPill}>
          <Leaf size={13} color={colors.primary} fill={colors.primary} />
          <Text style={styles.networkText}>OPTIMEAL GREEN NETWORK</Text>
        </View>
      </View>

      {/* Center Circular Progress + Orbiting Icons */}
      <View style={styles.center}>
        <View style={styles.ringStage}>
          <View style={styles.glowBg} />
          <Svg width={200} height={200} viewBox="0 0 200 200">
            <Circle
              cx={100}
              cy={100}
              r={86}
              stroke="#E2E8F0"
              strokeWidth={6}
              fill="none"
            />
            <Circle
              cx={100}
              cy={100}
              r={86}
              stroke={colors.primary}
              strokeWidth={6}
              strokeDasharray={`${circumference} ${circumference}`}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              rotation="-90"
              origin="100, 100"
              fill="none"
            />
          </Svg>

          {/* 4 Orbiting Floating Icons matching 01.15 */}
          <Animated.View style={[styles.orbitLayer, orbitStyle]}>
            <View style={[styles.orbitBadge, styles.orbitTop]}>
              <Leaf size={16} color={colors.primary} fill={colors.primary} />
            </View>
            <View style={[styles.orbitBadge, styles.orbitRight]}>
              <Apple size={16} color={colors.danger} fill={colors.danger} />
            </View>
            <View style={[styles.orbitBadge, styles.orbitBottom]}>
              <MapPin size={16} color={colors.primary} />
            </View>
            <View style={[styles.orbitBadge, styles.orbitLeft]}>
              <HandHeart size={16} color="#B91C1C" />
            </View>
            <View style={[styles.orbitBadge, styles.orbitBottomRight]}>
              <Croissant size={15} color={colors.accentOrange} />
            </View>
          </Animated.View>

          <View style={styles.centerCard}>
            <View style={styles.centerIconCircle}>
              <UtensilsCrossed size={24} color={colors.primaryDark} />
            </View>
            <Text style={styles.percentText}>
              {percent} <Text style={styles.percentSign}>%</Text>
            </Text>
          </View>
        </View>

        <View style={styles.copyBlock}>
          <Text style={styles.title}>
            Đang thiết lập không gian của{"\n"}bạn...
          </Text>
          <Text style={styles.subtitle}>
            Tối ưu các ưu đãi ẩm thực giải cứu và{"\n"}điểm sẻ chia gần bạn
            nhất.
          </Text>
        </View>

        <View style={styles.statusPill}>
          <View style={styles.statusIcon}>
            <RefreshCw size={14} color="#B45309" />
          </View>
          <Text style={styles.statusText} numberOfLines={1}>
            {STATUS_MESSAGES[statusIndex]}
          </Text>
        </View>

        <View style={styles.linearTrack}>
          <View style={[styles.linearFill, { width: `${percent}%` }]} />
        </View>
      </View>

      {/* Bottom Real-time Impact Card */}
      <View style={styles.impactCard}>
        <View style={styles.impactTop}>
          <View style={styles.impactIcon}>
            <Recycle size={18} color={colors.primaryDark} />
          </View>
          <View style={styles.flex}>
            <Text style={styles.impactLabel}>
              TÁC ĐỘNG TÍCH CỰC • Thời gian thực
            </Text>
            <Text style={styles.impactBody}>
              Mỗi phút trôi qua, cộng đồng Optimeal giảm thiểu trung bình{" "}
              <Text style={styles.impactHighlight}>4.5kg</Text> thực phẩm bị
              lãng phí.
            </Text>
          </View>
        </View>

        <View style={styles.impactFooter}>
          <Flame size={14} color="#B45309" />
          <Text style={styles.impactStat}>1,420+ bữa ăn vừa được sẻ chia</Text>
          <Text style={styles.impactArea}>Quận 1, Bình Thạnh...</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FAFBF9",
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    justifyContent: "space-between",
  },
  flex: { flex: 1 },
  topArea: {
    alignItems: "center",
    gap: spacing.md,
  },
  handleBar: {
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#E2E8F0",
  },
  networkPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
    backgroundColor: "#D1FAE5",
    paddingHorizontal: spacing.lg,
    paddingVertical: 6,
    borderRadius: radius.full,
  },
  networkText: {
    fontSize: 11.5,
    fontWeight: "700",
    color: colors.primaryDark,
    letterSpacing: 0.4,
  },
  center: {
    alignItems: "center",
    gap: spacing.lg,
  },
  ringStage: {
    width: 224,
    height: 224,
    alignItems: "center",
    justifyContent: "center",
  },
  glowBg: {
    position: "absolute",
    width: 176,
    height: 176,
    borderRadius: 88,
    backgroundColor: "rgba(167, 243, 208, 0.25)",
  },
  orbitLayer: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  orbitBadge: {
    position: "absolute",
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    ...shadows.card,
  },
  orbitTop: { top: 4, left: 48 },
  orbitRight: { top: 26, right: 8 },
  orbitBottom: { bottom: 6, left: 48 },
  orbitLeft: { left: 2, top: 82 },
  orbitBottomRight: { bottom: 26, right: 6 },
  centerCard: {
    position: "absolute",
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    ...shadows.floating,
  },
  centerIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#E6F4EA",
    alignItems: "center",
    justifyContent: "center",
  },
  percentText: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.textPrimary,
  },
  percentSign: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  copyBlock: {
    alignItems: "center",
    gap: spacing.xs + 2,
  },
  title: {
    ...typography.h1,
    fontSize: 22,
    lineHeight: 30,
    color: colors.textPrimary,
    textAlign: "center",
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },
  statusPill: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.surface,
    padding: spacing.sm + 2,
    borderRadius: radius.full,
    ...shadows.card,
  },
  statusIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FEF3C7",
    alignItems: "center",
    justifyContent: "center",
  },
  statusText: {
    flex: 1,
    ...typography.caption,
    fontWeight: "600",
    color: colors.textPrimary,
  },
  linearTrack: {
    width: "72%",
    height: 5,
    borderRadius: 3,
    backgroundColor: "#E2E8F0",
    overflow: "hidden",
  },
  linearFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  impactCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadows.card,
  },
  impactTop: {
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "flex-start",
  },
  impactIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#A7F3D0",
    alignItems: "center",
    justifyContent: "center",
  },
  impactLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: 3,
  },
  impactBody: {
    ...typography.caption,
    fontSize: 12.5,
    color: colors.textPrimary,
    lineHeight: 18,
  },
  impactHighlight: {
    fontWeight: "700",
    color: colors.primary,
  },
  impactFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    paddingTop: spacing.sm,
  },
  impactStat: {
    fontSize: 11.5,
    fontWeight: "600",
    color: colors.textSecondary,
    flex: 1,
  },
  impactArea: {
    fontSize: 11.5,
    fontWeight: "700",
    color: colors.primary,
  },
});
