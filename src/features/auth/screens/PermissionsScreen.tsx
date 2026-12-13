import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowRight,
  Bell,
  Check,
  Heart,
  Navigation,
  Shield,
  Store,
  Users,
  Zap,
} from "lucide-react-native";
import { AuthScreenProps } from "../../../navigation/authTypes";

import { AppButton } from "../../../shared/components/AppButton";
import { ProgressStepsBar } from "../../../shared/components/ProgressStepsBar";
import { colors, radius, shadows, spacing, typography } from "../../../theme/tokens";
import { AuthTopBar } from "../components/AuthTopBar";

type Props = AuthScreenProps<"Permissions">;

/**
 * 01.14 · Cấp quyền vị trí và truy cập
 */
export function PermissionsScreen({ navigation }: Props) {
  const [locationGranted, setLocationGranted] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(true);
  const handleRequestPermissions = () => {
    // Bản demo chỉ mô phỏng lựa chọn quyền để luôn đi được hết onboarding.
    navigation.replace("SetupProcessing");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AuthTopBar
        title="Permissions"
        onBack={() => navigation.goBack()}
        rightVariant="logo"
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <ProgressStepsBar
          stepLabel="Bước 3/3: Cấp quyền truy cập"
          progressPercent={100}
          rightText="100% Hoàn thành"
          highlightRightPill
          showLeafIcon
        />

        {/* Hero Dual-card graphic matching 01.14 */}
        <View style={styles.heroCircle}>
          <View style={styles.greenTile}>
            <View style={styles.whiteRing} />
          </View>
          <View style={styles.orangeTile}>
            <Bell
              size={22}
              color={colors.textPrimary}
              fill={colors.textPrimary}
            />
            <View style={styles.heartPin}>
              <Heart size={10} color="#FFFFFF" fill="#FFFFFF" />
            </View>
          </View>
        </View>

        <View style={styles.titleBlock}>
          <Text style={styles.title}>Cho phép truy cập</Text>
          <Text style={styles.subtitle}>
            Để Optimeal kết nối bạn với những phần thực phẩm cứu trợ tươi ngon
            nhất đúng lúc và đúng nơi.
          </Text>
        </View>

        {/* Card 1: Vị trí địa lý */}
        <Pressable
          onPress={() => setLocationGranted((prev) => !prev)}
          style={styles.permCard}
        >
          <View style={[styles.permIconBox, { backgroundColor: "#A7F3D0" }]}>
            <Navigation size={20} color={colors.primaryDark} />
          </View>
          <View style={styles.flex}>
            <View style={styles.permTitleRow}>
              <Text style={styles.permHeader}>Vị trí địa lý</Text>
              <View style={styles.requiredBadge}>
                <Text style={styles.requiredBadgeText}>Bắt buộc</Text>
              </View>
            </View>
            <Text style={styles.permTitle}>Tìm thực phẩm quanh bạn</Text>
            <Text style={styles.permDesc}>
              Hiển thị các tiệm bánh, nhà hàng và bếp ăn 0 đồng trong bán kính
              từ 500m đến 3km.
            </Text>
            <View style={styles.statChip}>
              <Store size={12} color={colors.primary} />
              <Text style={styles.statChipText}>
                Phát hiện 14 điểm chia sẻ gần đây
              </Text>
            </View>
          </View>
          <View
            style={[
              styles.checkCircle,
              locationGranted && styles.checkCircleActive,
            ]}
          >
            {locationGranted && (
              <Check size={14} color="#FFFFFF" strokeWidth={3} />
            )}
          </View>
        </Pressable>

        {/* Card 2: Thông báo đẩy */}
        <View style={styles.permCard}>
          <View style={[styles.permIconBox, { backgroundColor: "#FDE68A" }]}>
            <Bell size={20} color="#B45309" />
          </View>
          <View style={styles.flex}>
            <View style={styles.permTitleRow}>
              <Text style={styles.permHeader}>Thông báo đẩy</Text>
              <View style={styles.recommendBadge}>
                <Text style={styles.recommendBadgeText}>Khuyên dùng</Text>
              </View>
            </View>
            <Text style={styles.permTitle}>
              Nhận tin túi bất ngờ & Suất ăn mới
            </Text>
            <Text style={styles.permDesc}>
              Báo ngay khi có đợt phát cơm miễn phí hoặc túi thực phẩm giảm 70%
              vừa được mở bán.
            </Text>
            <View style={styles.statChip}>
              <Zap size={12} color={colors.accentOrange} />
              <Text style={styles.statChipText}>
                Cập nhật nhanh vào 17:30 - 20:00 hằng ngày
              </Text>
            </View>
          </View>
          <Switch
            value={pushEnabled}
            onValueChange={setPushEnabled}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor="#FFFFFF"
          />
        </View>

        {/* Community Proof */}
        <View style={styles.communityCard}>
          <View style={styles.communityIcon}>
            <Users size={18} color={colors.primary} />
          </View>
          <View style={styles.flex}>
            <Text style={styles.communityTitle}>
              Cộng đồng Optimeal Việt Nam
            </Text>
            <Text style={styles.communitySub}>
              Đã cứu hơn 82.400 bữa ăn khỏi lãng phí
            </Text>
          </View>
        </View>

        <AppButton
          title="Cho phép truy cập"
          onPress={handleRequestPermissions}
          rightIcon={<ArrowRight size={18} color={colors.textInverse} />}
        />

        <Pressable
          onPress={() => navigation.replace("SetupProcessing")}
          style={styles.laterBtn}
        >
          <Text style={styles.laterText}>Để sau</Text>
        </Pressable>

        <View style={styles.noteRow}>
          <Shield size={14} color={colors.textMuted} />
          <Text style={styles.noteText}>
            Bản dùng thử mô phỏng quyền truy cập. Bạn có thể chọn Cho phép hoặc
            Để sau để tiếp tục.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F9FBFA" },
  flex: { flex: 1 },
  scroll: {
    padding: spacing.xl,
    gap: spacing.lg,
    paddingBottom: spacing["2xl"],
  },
  heroCircle: {
    alignSelf: "center",
    width: 132,
    height: 132,
    borderRadius: 66,
    backgroundColor: "#ECFDF5",
    borderWidth: 6,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    ...shadows.card,
  },
  greenTile: {
    width: 62,
    height: 62,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    transform: [{ rotate: "-10deg" }, { translateX: -12 }, { translateY: -6 }],
  },
  whiteRing: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 6,
    borderColor: "#FFFFFF",
  },
  orangeTile: {
    position: "absolute",
    right: 22,
    bottom: 22,
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: colors.accentOrange,
    alignItems: "center",
    justifyContent: "center",
    transform: [{ rotate: "8deg" }],
    ...shadows.card,
  },
  heartPin: {
    position: "absolute",
    top: -6,
    right: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#E11D48",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  titleBlock: {
    alignItems: "center",
    gap: spacing.xs + 2,
  },
  title: {
    ...typography.h1,
    fontSize: 25,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },
  permCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md,
    ...shadows.card,
  },
  permIconBox: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  permTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  permHeader: {
    ...typography.caption,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  requiredBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  requiredBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  recommendBadge: {
    backgroundColor: "#D97706",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  recommendBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  permTitle: {
    ...typography.h3,
    fontSize: 15,
    fontWeight: "700",
    color: colors.textPrimary,
    marginTop: 3,
  },
  permDesc: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 17,
    marginTop: 3,
  },
  statChip: {
    marginTop: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#EEF2FF",
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 5,
    borderRadius: radius.sm,
  },
  statChipText: {
    fontSize: 11.5,
    fontWeight: "600",
    color: colors.textPrimary,
    flex: 1,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  checkCircleActive: {
    backgroundColor: colors.primary,
  },
  communityCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: "#EEF2FF",
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  communityIcon: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  communityTitle: {
    ...typography.bodyMedium,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  communitySub: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  laterBtn: {
    alignSelf: "center",
    paddingVertical: spacing.xs,
  },
  laterText: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    fontWeight: "700",
  },
  noteRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs + 2,
  },
  noteText: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: "center",
    flex: 1,
  },
});
