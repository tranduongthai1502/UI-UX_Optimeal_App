import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ChevronDown,
  Compass,
  HandHeart,
  Heart,
  Leaf,
  MapPin,
  PlusCircle,
  Search,
  ShoppingBasket,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react-native";
import { AppButton } from "../../../shared/components/AppButton";
import { colors, radius, shadows, spacing, typography } from "../../../theme/tokens";
import { useAuthStore } from "../../auth/store/authStore";
import { TooltipGuideModal } from "../components/TooltipGuideModal";
import { go } from "../../../ui/kit";

/**
 * 01.16 · Trang chủ lần đầu · Chưa có mẻ gần bạn
 * Kèm 01.17 · TooltipGuideModal hướng dẫn lần đầu.
 */
export function HomeDashboardScreen() {
  const showFirstTimeGuide = useAuthStore((s) => s.showFirstTimeGuide);
  const dismissFirstTimeGuide = useAuthStore((s) => s.dismissFirstTimeGuide);
  const reopenFirstTimeGuide = useAuthStore((s) => s.reopenFirstTimeGuide);

  const [radiusKm, setRadiusKm] = useState<2 | 5>(2);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Location & Radius Row matching 01.16 */}
        <View style={styles.locationRow}>
          <Pressable style={styles.locationChip}>
            <MapPin size={14} color={colors.primary} />
            <Text style={styles.locationText}>Bến Nghé, Quận 1</Text>
            <ChevronDown size={15} color={colors.textSecondary} />
          </Pressable>

          <Pressable
            onPress={() => setRadiusKm((r) => (r === 2 ? 5 : 2))}
            style={styles.radiusPill}
          >
            <View style={styles.radiusDot} />
            <Text style={styles.radiusText}>Bán kính {radiusKm}km</Text>
          </Pressable>
        </View>

        {/* Search + Filter Row */}
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Search size={18} color={colors.textMuted} />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Tìm món ăn, tiệm bánh, bếp 0 đồng"
              placeholderTextColor={colors.textMuted}
              style={styles.searchInput}
            />
          </View>

          <Pressable
            onPress={reopenFirstTimeGuide}
            style={styles.filterBtn}
            accessibilityLabel="Mở hướng dẫn hoặc bộ lọc"
          >
            <SlidersHorizontal size={18} color={colors.textPrimary} />
          </Pressable>
        </View>

        {/* Empty State Circular Illustration (01.16) */}
        <View style={styles.illustrationWrap}>
          <View style={styles.outerGlowCircle}>
            <View style={styles.dashedCircle}>
              <View style={styles.sparkleTop}>
                <Sparkles size={16} color={colors.accentOrange} />
              </View>
              <View style={styles.leafBadge}>
                <Leaf size={16} color="#FFFFFF" />
              </View>
              <View style={styles.heartBadge}>
                <Heart size={15} color="#FFFFFF" fill="#FFFFFF" />
              </View>
              <View style={styles.basketStage}>
                <ShoppingBasket size={56} color="#D97706" />
              </View>
            </View>
          </View>
        </View>

        {/* Copy & CTA */}
        <View style={styles.emptyCopy}>
          <Text style={styles.emptyTitle}>Chưa có mẻ nào quanh bạn</Text>
          <Text style={styles.emptyDesc}>
            Khu vực này hiện chưa có thực phẩm dư hoặc bếp từ thiện nào mở
            phiên. Hãy là người đầu tiên ghim để lan tỏa bữa ăn yêu thương!
          </Text>
        </View>

        <View style={styles.actionsBlock}>
          <AppButton
            title="Ghim mẻ tặng ngay"
            onPress={() => go("pin")}
            leftIcon={<PlusCircle size={18} color={colors.textInverse} />}
          />

          <AppButton
            title={`Mở rộng bán kính tìm kiếm (${radiusKm === 2 ? "5km" : "2km"})`}
            onPress={() => setRadiusKm((r) => (r === 2 ? 5 : 2))}
            variant="secondary"
            leftIcon={<Compass size={18} color={colors.primary} />}
            style={styles.expandBtn}
          />
        </View>

        {/* Neighborhood Tip Card */}
        <View style={styles.tipCard}>
          <View style={styles.tipIcon}>
            <HandHeart size={18} color="#92400E" />
          </View>
          <View style={styles.flex}>
            <Text style={styles.tipTitle}>Mẹo gắn kết khu phố</Text>
            <Text style={styles.tipBody}>
              Bánh mì, cơm trưa văn phòng hay nông sản sạch thừa dịp cuối ngày
              đều có thể cứu lãng phí và đến tay người đang cần!
            </Text>
          </View>
        </View>

        <Pressable onPress={reopenFirstTimeGuide} style={styles.replayLink}>
          <Text style={styles.replayLinkText}>
            Xem lại hướng dẫn sử dụng lần đầu (4 bước)
          </Text>
        </Pressable>
      </ScrollView>

      <TooltipGuideModal
        visible={showFirstTimeGuide}
        onClose={dismissFirstTimeGuide}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  flex: { flex: 1 },
  scroll: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing["3xl"],
    gap: spacing.lg,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  locationChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#E2E8F0",
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
  },
  locationText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  radiusPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#FDE68A",
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    borderRadius: radius.full,
  },
  radiusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#92400E",
  },
  radiusText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#78350F",
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm + 2,
  },
  searchBox: {
    flex: 1,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: "#F1F5F9",
    paddingHorizontal: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 13.5,
    color: colors.textPrimary,
  },
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
  illustrationWrap: {
    alignItems: "center",
    marginTop: spacing.md,
  },
  outerGlowCircle: {
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: "#ECFDF5",
    alignItems: "center",
    justifyContent: "center",
  },
  dashedCircle: {
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "#A7F3D0",
    alignItems: "center",
    justifyContent: "center",
  },
  sparkleTop: {
    position: "absolute",
    top: 8,
  },
  leafBadge: {
    position: "absolute",
    top: 34,
    left: 22,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primaryDark,
    alignItems: "center",
    justifyContent: "center",
    ...shadows.card,
  },
  heartBadge: {
    position: "absolute",
    top: 38,
    right: 18,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#DC2626",
    alignItems: "center",
    justifyContent: "center",
    ...shadows.card,
  },
  basketStage: {
    marginTop: 28,
    width: 100,
    height: 76,
    borderRadius: 38,
    backgroundColor: "#E2E8F0",
    alignItems: "center",
    justifyContent: "center",
  },
  emptyCopy: {
    alignItems: "center",
    gap: spacing.sm,
  },
  emptyTitle: {
    ...typography.h1,
    fontSize: 22,
    color: colors.textPrimary,
    textAlign: "center",
  },
  emptyDesc: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 20,
    paddingHorizontal: spacing.sm,
  },
  actionsBlock: {
    gap: spacing.md,
  },
  expandBtn: {
    backgroundColor: "#E8EEF5",
  },
  tipCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md,
    backgroundColor: "#F1F5F9",
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  tipIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FED7AA",
    alignItems: "center",
    justifyContent: "center",
  },
  tipTitle: {
    ...typography.bodyMedium,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  tipBody: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 18,
    marginTop: 2,
  },
  replayLink: {
    alignSelf: "center",
    paddingVertical: spacing.xs,
  },
  replayLinkText: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: "600",
  },
});
