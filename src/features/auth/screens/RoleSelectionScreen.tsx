import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowRight,
  Check,
  HandHeart,
  Heart,
  Leaf,
  ShieldCheck,
  ShoppingBag,
  Store,
  TrendingUp,
  Zap,
} from "lucide-react-native";
import { AuthScreenProps } from "../../../navigation/authTypes";

import { AppButton } from "../../../shared/components/AppButton";
import { ProgressStepsBar } from "../../../shared/components/ProgressStepsBar";
import type { UserRole } from "../../../shared/types/domain";
import { colors, radius, shadows, spacing, typography } from "../../../theme/tokens";
import { AuthTopBar } from "../components/AuthTopBar";
import { useAuthStore } from "../store/authStore";

type Props = AuthScreenProps<"RoleSelection">;

interface RoleCardConfig {
  role: UserRole;
  title: string;
  description: string;
  benefit: string;
  benefitColor: string;
  iconBg: string;
  iconColor: string;
  renderIcon: (color: string) => React.ReactNode;
  renderBenefitIcon: (color: string) => React.ReactNode;
}

const ROLE_CARDS: RoleCardConfig[] = [
  {
    role: "individual",
    title: "Cá nhân / Hộ gia đình",
    description:
      "Săn túi thực phẩm bất ngờ giảm giá đến 70%, nhận hoặc tặng món ăn miễn phí gần bạn.",
    benefit: "Tiết kiệm chi tiêu & bảo vệ môi trường",
    benefitColor: colors.primary,
    iconBg: "#A7F3D0",
    iconColor: colors.primaryDark,
    renderIcon: (c) => <ShoppingBag size={22} color={c} />,
    renderBenefitIcon: (c) => <Leaf size={14} color={c} fill={c} />,
  },
  {
    role: "merchant",
    title: "Cửa hàng / Nhà hàng / Siêu thị",
    description:
      "Thanh lý thực phẩm dư cuối ngày, giảm thiểu lãng phí và thu hồi chi phí hiệu quả.",
    benefit: "Tăng doanh thu & kết nối 50k+ khách lân cận",
    benefitColor: "#B45309",
    iconBg: "#E2E8F0",
    iconColor: colors.textPrimary,
    renderIcon: (c) => <Store size={22} color={c} />,
    renderBenefitIcon: (c) => <TrendingUp size={14} color={c} />,
  },
  {
    role: "charity_kitchen",
    title: "Bếp ăn từ thiện / Điểm thiện nguyện",
    description:
      "Tiếp nhận nguồn nguyên liệu cứu trợ sạch và điều phối suất cơm 0 đồng cho người cần.",
    benefit: "Hỗ trợ 100% chi phí vận hành nền tảng",
    benefitColor: "#B91C1C",
    iconBg: "#FDE2E2",
    iconColor: "#B91C1C",
    renderIcon: (c) => <HandHeart size={22} color={c} />,
    renderBenefitIcon: (c) => <Heart size={14} color={c} fill={c} />,
  },
];

/**
 * 01.10 · Chọn vai trò cộng đồng
 * 01.11 · Chọn vai trò cộng đồng · Phiên bản 2 & 3 (chuyển trạng thái chọn tương tác)
 */
export function RoleSelectionScreen({ navigation }: Props) {
  const selectedRole = useAuthStore((s) => s.selectedRole);
  const setRole = useAuthStore((s) => s.setRole);

  return (
    <SafeAreaView style={styles.safe}>
      <AuthTopBar
        title="Role Selection"
        onBack={() => navigation.goBack()}
        rightVariant="logo"
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <ProgressStepsBar
          stepLabel="BƯỚC 1/3: VAI TRÒ CỦA BẠN"
          progressPercent={33}
          rightText="33%"
        />

        <View style={styles.headerText}>
          <Text style={styles.title}>
            Bạn là ai trong cộng đồng{"\n"}Optimeal?
          </Text>
          <Text style={styles.subtitle}>
            Chọn vai trò để nhận trải nghiệm và tính năng phù hợp nhất với bạn.
          </Text>
        </View>

        <View style={styles.cardsList}>
          {ROLE_CARDS.map((card) => {
            const isSelected = selectedRole === card.role;
            return (
              <Pressable
                key={card.role}
                onPress={() => setRole(card.role)}
                style={[styles.roleCard, isSelected && styles.roleCardSelected]}
              >
                <View style={styles.cardTopRow}>
                  <View style={styles.iconWrap}>
                    <View
                      style={[
                        styles.iconCircle,
                        { backgroundColor: card.iconBg },
                      ]}
                    >
                      {card.renderIcon(card.iconColor)}
                    </View>
                    {isSelected && (
                      <View style={styles.zapBadge}>
                        <Zap size={10} color="#78350F" fill="#78350F" />
                      </View>
                    )}
                  </View>

                  <View
                    style={[
                      styles.radioCircle,
                      isSelected && styles.radioSelected,
                    ]}
                  >
                    {isSelected && (
                      <Check size={14} color="#FFFFFF" strokeWidth={3} />
                    )}
                  </View>
                </View>

                <Text
                  style={[
                    styles.cardTitle,
                    isSelected &&
                      card.role === "merchant" && { color: colors.primary },
                  ]}
                >
                  {card.title}
                </Text>
                <Text style={styles.cardDesc}>{card.description}</Text>

                <View style={styles.benefitRow}>
                  {card.renderBenefitIcon(card.benefitColor)}
                  <Text
                    style={[styles.benefitText, { color: card.benefitColor }]}
                  >
                    {card.benefit}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.verifyBox}>
          <ShieldCheck size={18} color={colors.primary} />
          <Text style={styles.verifyText}>
            Mọi đối tác đều được chứng thực an toàn thực phẩm và cấp chứng nhận{" "}
            <Text style={styles.verifyBold}>Cộng đồng Xanh.</Text>
          </Text>
        </View>

        <AppButton
          title="Tiếp tục"
          onPress={() => navigation.navigate("ProfileSetup")}
          rightIcon={<ArrowRight size={18} color={colors.textInverse} />}
        />

        <Text style={styles.footerNote}>
          Bạn luôn có thể thêm hoặc thay đổi vai trò sau này trong Cài đặt tài
          khoản.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F9FBFA" },
  scroll: {
    padding: spacing.xl,
    gap: spacing.lg,
    paddingBottom: spacing["2xl"],
  },
  headerText: {
    gap: spacing.xs + 2,
  },
  title: {
    ...typography.h1,
    fontSize: 24,
    lineHeight: 31,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  cardsList: {
    gap: spacing.md,
  },
  roleCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1.5,
    borderColor: "transparent",
    gap: spacing.sm,
    ...shadows.card,
  },
  roleCardSelected: {
    borderColor: colors.primary,
  },
  cardTopRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  iconWrap: {
    position: "relative",
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  zapBadge: {
    position: "absolute",
    bottom: -2,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.accentOrange,
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#E2E8F0",
    alignItems: "center",
    justifyContent: "center",
  },
  radioSelected: {
    backgroundColor: colors.primary,
  },
  cardTitle: {
    ...typography.h3,
    fontSize: 16.5,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  cardDesc: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 19,
  },
  benefitRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
    marginTop: 2,
  },
  benefitText: {
    ...typography.caption,
    fontWeight: "700",
  },
  verifyBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: "#F1F5F9",
    borderRadius: radius.md,
    padding: spacing.md,
  },
  verifyText: {
    flex: 1,
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 17,
  },
  verifyBold: {
    fontWeight: "700",
    color: colors.textPrimary,
  },
  footerNote: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 17,
  },
});
