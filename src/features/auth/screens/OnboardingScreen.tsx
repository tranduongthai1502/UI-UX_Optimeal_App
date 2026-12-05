import React, { useRef, useState } from "react";
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  Clock,
  HandHeart,
  Leaf,
  MapPin,
  Navigation,
  PiggyBank,
  Recycle,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Utensils,
  Zap,
} from "lucide-react-native";
import { AuthScreenProps } from "../../../navigation/authTypes";

import { AppButton } from "../../../shared/components/AppButton";
import { colors, radius, shadows, spacing, typography } from "../../../theme/tokens";

type Props = AuthScreenProps<"Onboarding">;

const SLIDES = [{ id: "map" }, { id: "charity" }, { id: "ai" }] as const;

/**
 * 01.02 · Giới thiệu · Chia sẻ thực phẩm trên bản đồ
 * 01.03 · Giới thiệu · Nhận thực phẩm và cơm miễn phí
 * 01.04 · Giới thiệu · Trợ lý AI cho bếp thiện nguyện
 */
export function OnboardingScreen({ navigation }: Props) {
  const { width } = useWindowDimensions();
  const listRef = useRef<FlatList<(typeof SLIDES)[number]>>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const goToSlide = (nextIdx: number) => {
    listRef.current?.scrollToIndex({ index: nextIdx, animated: true });
    setActiveIndex(nextIdx);
  };

  const handleNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      goToSlide(activeIndex + 1);
    } else {
      navigation.replace("Login");
    }
  };

  const handleScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / width);
    setActiveIndex(idx);
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Top Header Bar thay đổi theo slide 01.02 / 01.03 / 01.04 */}
      <View style={styles.topRow}>
        {activeIndex === 0 && (
          <View style={styles.topBadgeGreen}>
            <Leaf size={13} color={colors.primary} fill={colors.primary} />
            <Text style={styles.topBadgeGreenText}>CỘNG ĐỒNG XANH</Text>
          </View>
        )}
        {activeIndex === 1 && (
          <Pressable
            onPress={() => goToSlide(0)}
            style={styles.backCircle}
            hitSlop={8}
          >
            <ArrowLeft size={18} color={colors.textPrimary} />
          </Pressable>
        )}
        {activeIndex === 2 && (
          <View style={styles.topAiRow}>
            <View style={styles.orangeDot} />
            <Text style={styles.topAiLabel}>BẾP THIỆN NGUYỆN 4.0</Text>
          </View>
        )}

        <Pressable onPress={() => navigation.replace("Login")} hitSlop={10}>
          <Text style={styles.skipText}>Bỏ qua</Text>
        </Pressable>
      </View>

      <FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            {item.id === "map" && <SlideOneMap />}
            {item.id === "charity" && <SlideTwoCharity />}
            {item.id === "ai" && <SlideThreeAI />}
          </View>
        )}
      />

      {/* Pagination Dots + CTA */}
      <View style={styles.bottomArea}>
        <View style={styles.dotsRow}>
          {SLIDES.map((s, idx) => (
            <View
              key={s.id}
              style={[
                styles.dot,
                idx === activeIndex ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>

        <AppButton
          title={activeIndex === SLIDES.length - 1 ? "Bắt đầu" : "Tiếp tục"}
          onPress={handleNext}
          rightIcon={<ArrowRight size={18} color={colors.textInverse} />}
        />
      </View>
    </SafeAreaView>
  );
}

function SlideOneMap() {
  return (
    <View style={styles.slideBody}>
      {/* Mock map preview card matching 01.02 */}
      <View style={styles.mapPreviewCard}>
        <View style={styles.mapBgGrid} />

        <View style={styles.mapAlertPill}>
          <View style={styles.amberDot} />
          <Text style={styles.mapAlertText}>
            3 điểm giải cứu thực phẩm cách bạn {"<"} 800m
          </Text>
        </View>

        <View style={[styles.pinCard, styles.pinTopRight]}>
          <View style={[styles.pinThumb, { backgroundColor: "#FDE68A" }]}>
            <Utensils size={16} color="#92400E" />
          </View>
          <View style={{ flex: 1 }}>
            <View style={styles.pinTitleRow}>
              <Text style={styles.pinTitle}>Bánh tươi</Text>
              <View style={styles.discountTag}>
                <Text style={styles.discountText}>-70%</Text>
              </View>
            </View>
            <Text style={styles.pinPrice}>15.000đ</Text>
          </View>
        </View>

        <View style={styles.userRadarOuter}>
          <View style={styles.userRadarInner} />
        </View>

        <View style={[styles.pinCard, styles.pinBottomLeft]}>
          <View style={[styles.pinThumb, { backgroundColor: "#DCFCE7" }]}>
            <Leaf size={16} color={colors.primary} />
          </View>
          <View>
            <View style={styles.pinTitleRow}>
              <Text style={styles.pinTitle}>Rau củ sạch</Text>
              <View style={styles.almostGoneTag}>
                <Text style={styles.almostGoneText}>Gần hết</Text>
              </View>
            </View>
            <Text style={styles.pinPrice}>0đ • Tặng</Text>
          </View>
        </View>

        <View style={styles.avocadoChip}>
          <Text style={styles.avocadoText}>🥑 Bơ Đắk Lắk •</Text>
        </View>

        <View style={styles.locationBar}>
          <MapPin size={15} color={colors.primary} />
          <Text style={styles.locationText}>Phường Bến Nghé, Quận 1</Text>
          <SlidersHorizontal size={15} color={colors.textSecondary} />
        </View>
      </View>

      <View style={styles.copyCenter}>
        <Text style={styles.slideTitle}>
          Ghim nguyên liệu{"\n"}dư trên bản đồ
        </Text>
        <Text style={styles.slideDesc}>
          Dễ dàng chia sẻ hoặc tìm kiếm các gói thực phẩm ngon lành còn hạn sử
          dụng từ các siêu thị, tiệm bánh và gia đình quanh bạn.
        </Text>
      </View>

      <View style={styles.metricsRow}>
        <View style={styles.metricItem}>
          <View
            style={[styles.metricIconCircle, { backgroundColor: "#BBF7D0" }]}
          >
            <Recycle size={16} color={colors.primary} />
          </View>
          <View>
            <Text style={styles.metricLabel}>Giảm lãng phí</Text>
            <Text style={styles.metricValue}>~2.4 kg CO₂/phần</Text>
          </View>
        </View>
        <View style={styles.metricDivider} />
        <View style={styles.metricItem}>
          <View
            style={[styles.metricIconCircle, { backgroundColor: "#FED7AA" }]}
          >
            <PiggyBank size={16} color="#9A3412" />
          </View>
          <View>
            <Text style={styles.metricLabel}>Tiết kiệm đến</Text>
            <Text style={styles.metricValue}>50% - 70%</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

function SlideTwoCharity() {
  return (
    <View style={styles.slideBody}>
      <LinearGradient
        colors={["#E0F2FE", "#FEF3C7", "#DCFCE7"]}
        style={styles.charityCard}
      >
        <View style={styles.zeroDongBadge}>
          <Text style={styles.zeroDongText}>♥ Bếp ăn 0đ</Text>
        </View>

        <View style={styles.stallSign}>
          <Text style={styles.stallSignTitle}>BẾP ĂN 0 ĐỒNG</Text>
          <Text style={styles.stallSignSub}>PHÁT CƠM MIỄN PHÍ</Text>
        </View>

        <View style={styles.stallIllustration}>
          <View style={styles.stallIconBox}>
            <HandHeart size={42} color={colors.primary} />
          </View>
          <Text style={styles.stallCaption}>
            Kết nối suất cơm nóng hổi đến đúng người cần mỗi ngày
          </Text>
        </View>

        <View style={styles.warmSharePill}>
          <Leaf size={13} color={colors.primary} />
          <Text style={styles.warmShareText}>Ấm lòng sẻ chia</Text>
        </View>
      </LinearGradient>

      <View style={styles.copyCenter}>
        <View style={styles.mutualPill}>
          <HandHeart size={13} color={colors.primary} />
          <Text style={styles.mutualPillText}>CỘNG ĐỒNG TƯƠNG THÂN</Text>
        </View>
        <Text style={styles.slideTitle}>
          Nhận đồ & điểm phát cơm{"\n"}miễn phí
        </Text>
        <Text style={styles.slideDesc}>
          Tra cứu nhanh các bếp ăn 0 đồng, điểm phát cơm từ thiện và thực phẩm
          cứu trợ dành cho sinh viên, người lao động và mái ấm.
        </Text>
      </View>

      <View style={styles.twoMiniCards}>
        <View style={styles.miniCard}>
          <View
            style={[styles.metricIconCircle, { backgroundColor: "#DCFCE7" }]}
          >
            <Navigation size={15} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.miniCardTitle}>Gần bạn nhất</Text>
            <Text style={styles.miniCardSub}>Cập nhật theo giờ</Text>
          </View>
        </View>

        <View style={styles.miniCard}>
          <View
            style={[styles.metricIconCircle, { backgroundColor: "#FEE2E2" }]}
          >
            <ShieldCheck size={15} color={colors.danger} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.miniCardTitle}>Xác minh thực phẩm</Text>
            <Text style={styles.miniCardSub}>An toàn & vệ sinh</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

function SlideThreeAI() {
  return (
    <View style={styles.slideBody}>
      <LinearGradient colors={["#F0FDF4", "#FFFBEB"]} style={styles.aiCard}>
        <View style={styles.aiOrbitOuter}>
          <View style={styles.aiFloatingCardLeft}>
            <View style={styles.aiBarGreen} />
            <View style={styles.aiBarGray} />
            <View style={styles.aiClockChip}>
              <Clock size={12} color={colors.accentOrange} />
            </View>
          </View>

          <View style={styles.aiFloatingCardRight}>
            <View style={styles.aiCheckCircle}>
              <Check size={11} color="#fff" strokeWidth={3} />
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <View style={styles.aiProgressGreen} />
              <View style={styles.aiProgressOrange} />
            </View>
          </View>

          <View style={styles.aiBotCore}>
            <Bot size={36} color={colors.primary} />
          </View>

          <View style={styles.aiSuatBadge}>
            <Text style={styles.aiSuatText}>120+ Suất ăn tối ưu</Text>
          </View>
        </View>

        <View style={styles.aiChipsRow}>
          <View style={styles.aiFeatureChip}>
            <Leaf size={13} color={colors.primary} />
            <Text style={styles.aiFeatureText}>Không lãng phí</Text>
          </View>
          <View style={styles.aiFeatureChip}>
            <Utensils size={13} color="#B45309" />
            <Text style={styles.aiFeatureText}>Đủ dưỡng chất</Text>
          </View>
          <View style={styles.aiFeatureChip}>
            <Zap size={13} color={colors.primary} />
            <Text style={styles.aiFeatureText}>Tối ưu tức thì</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.copyCenter}>
        <Text style={styles.slideTitle}>Trợ lý AI cho bếp thiện nguyện</Text>
        <Text style={styles.slideDesc}>
          Thuật toán thông minh tự động gợi ý thực đơn cân bằng dinh dưỡng từ
          nguồn nguyên liệu quyên góp và tối ưu phân bổ suất ăn.
        </Text>
        <View style={styles.aiMatchPill}>
          <Sparkles size={14} color={colors.accentOrange} />
          <Text style={styles.aiMatchText}>
            Đã khớp 18 loại rau củ sáng nay
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  topRow: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 44,
  },
  topBadgeGreen: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    borderRadius: radius.full,
  },
  topBadgeGreenText: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.primary,
  },
  backCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  topAiRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
  },
  orangeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accentOrange,
  },
  topAiLabel: {
    fontSize: 11.5,
    fontWeight: "700",
    color: colors.textSecondary,
    letterSpacing: 0.4,
  },
  skipText: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
  },
  slide: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
  },
  slideBody: {
    flex: 1,
    justifyContent: "space-between",
    paddingBottom: spacing.md,
  },
  mapPreviewCard: {
    height: 270,
    borderRadius: radius.xl,
    backgroundColor: "#F3F7F5",
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    justifyContent: "space-between",
    overflow: "hidden",
    ...shadows.card,
  },
  mapBgGrid: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "#EDF4F0",
  },
  mapAlertPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.lg,
    ...shadows.card,
  },
  amberDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accentOrange,
  },
  mapAlertText: {
    ...typography.caption,
    color: colors.textPrimary,
    fontWeight: "600",
    flex: 1,
  },
  pinCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.surface,
    padding: spacing.sm,
    borderRadius: radius.md,
    ...shadows.card,
  },
  pinTopRight: {
    alignSelf: "flex-end",
    width: 175,
  },
  pinBottomLeft: {
    alignSelf: "flex-start",
    width: 190,
  },
  pinThumb: {
    width: 34,
    height: 34,
    borderRadius: radius.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  pinTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  pinTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  pinPrice: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.primary,
  },
  discountTag: {
    backgroundColor: "#FDE68A",
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: radius.full,
  },
  discountText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#92400E",
  },
  almostGoneTag: {
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: radius.full,
  },
  almostGoneText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#B45309",
  },
  userRadarOuter: {
    alignSelf: "center",
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "rgba(20, 108, 67, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  userRadarInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  avocadoChip: {
    position: "absolute",
    right: 14,
    bottom: 64,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: radius.full,
    ...shadows.card,
  },
  avocadoText: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.textPrimary,
  },
  locationBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
  },
  locationText: {
    flex: 1,
    ...typography.caption,
    color: colors.textPrimary,
    fontWeight: "600",
  },
  copyCenter: {
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  slideTitle: {
    ...typography.h1,
    fontSize: 25,
    lineHeight: 33,
    color: colors.textPrimary,
    textAlign: "center",
  },
  slideDesc: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 21,
  },
  metricsRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  metricItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  metricIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  metricLabel: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  metricValue: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  metricDivider: {
    width: 1,
    height: 28,
    backgroundColor: colors.border,
    marginHorizontal: spacing.sm,
  },
  charityCard: {
    height: 255,
    borderRadius: radius.xl,
    padding: spacing.lg,
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: colors.primarySoft,
  },
  zeroDongBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#B91C1C",
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  zeroDongText: {
    fontSize: 11.5,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  stallSign: {
    alignSelf: "center",
    backgroundColor: "#FFFBEB",
    borderWidth: 2,
    borderColor: "#D97706",
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs + 2,
    alignItems: "center",
  },
  stallSignTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#92400E",
  },
  stallSignSub: {
    fontSize: 10,
    fontWeight: "700",
    color: "#B45309",
  },
  stallIllustration: {
    alignItems: "center",
    gap: spacing.xs,
  },
  stallIconBox: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "rgba(255,255,255,0.88)",
    alignItems: "center",
    justifyContent: "center",
  },
  stallCaption: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.textPrimary,
    textAlign: "center",
  },
  warmSharePill: {
    alignSelf: "flex-end",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    borderRadius: radius.full,
  },
  warmShareText: {
    fontSize: 11.5,
    fontWeight: "700",
    color: colors.primary,
  },
  mutualPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  mutualPillText: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.primary,
  },
  twoMiniCards: {
    flexDirection: "row",
    gap: spacing.md,
  },
  miniCard: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  miniCardTitle: {
    fontSize: 12.5,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  miniCardSub: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  aiCard: {
    height: 270,
    borderRadius: radius.xl,
    padding: spacing.md,
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: colors.primarySoft,
  },
  aiOrbitOuter: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  aiBotCore: {
    width: 78,
    height: 78,
    borderRadius: 24,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    ...shadows.floating,
  },
  aiFloatingCardLeft: {
    position: "absolute",
    top: 22,
    left: 10,
    width: 96,
    padding: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    gap: 6,
    ...shadows.card,
  },
  aiBarGreen: {
    height: 5,
    width: "60%",
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  aiBarGray: {
    height: 5,
    width: "85%",
    borderRadius: 3,
    backgroundColor: colors.border,
  },
  aiClockChip: {
    alignSelf: "flex-end",
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.warningBg,
    alignItems: "center",
    justifyContent: "center",
  },
  aiFloatingCardRight: {
    position: "absolute",
    top: 18,
    right: 10,
    width: 110,
    padding: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    ...shadows.card,
  },
  aiCheckCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  aiProgressGreen: {
    height: 5,
    width: "100%",
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  aiProgressOrange: {
    height: 5,
    width: "72%",
    borderRadius: 3,
    backgroundColor: colors.accentOrange,
  },
  aiSuatBadge: {
    marginTop: spacing.md,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    borderRadius: radius.full,
  },
  aiSuatText: {
    fontSize: 11.5,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  aiChipsRow: {
    flexDirection: "row",
    gap: spacing.xs + 2,
  },
  aiFeatureChip: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    backgroundColor: colors.surface,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    ...shadows.card,
  },
  aiFeatureText: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.textPrimary,
  },
  aiMatchPill: {
    marginTop: spacing.xs,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.full,
  },
  aiMatchText: {
    ...typography.caption,
    fontWeight: "600",
    color: colors.textPrimary,
  },
  bottomArea: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
    gap: spacing.lg,
  },
  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: spacing.xs + 2,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.primary,
  },
  dotInactive: {
    width: 6,
    backgroundColor: colors.border,
  },
});
