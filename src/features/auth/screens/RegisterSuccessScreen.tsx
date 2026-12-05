import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Clock, Gift } from "lucide-react-native";
import { AuthScreenProps } from "../../../navigation/authTypes";

import { colors, radius, shadows, spacing, typography } from "../../../theme/tokens";
import { SuccessFeedbackView } from "../components/SuccessFeedbackView";

type Props = AuthScreenProps<"RegisterSuccess">;

/**
 * 01.09 · Đăng ký · Thành công
 */
export function RegisterSuccessScreen({ navigation }: Props) {
  const [seconds, setSeconds] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);
    const redirect = setTimeout(
      () => navigation.replace("RoleSelection"),
      3000,
    );
    return () => {
      clearInterval(timer);
      clearTimeout(redirect);
    };
  }, [navigation]);

  return (
    <SuccessFeedbackView
      topBadgeText="Optimeal • Chào mừng thành viên mới"
      title="Đăng ký thành công!"
      description="Chào mừng bạn gia nhập cộng đồng Optimeal. Hãy cùng nhau giảm lãng phí thực phẩm và lan tỏa yêu thương!"
      ctaTitle="Bắt đầu khám phá ngay"
      onPressCta={() => navigation.replace("RoleSelection")}
      countdownText={`Tự động chuyển tiếp sau ${seconds}s...`}
      infoCard={
        <View style={styles.giftCard}>
          <View style={styles.giftIcon}>
            <Gift size={22} color="#B45309" />
          </View>
          <View style={styles.flex}>
            <View style={styles.titleRow}>
              <Text style={styles.giftTitle}>Tài khoản đã kích hoạt</Text>
              <View style={styles.greenDot} />
            </View>
            <Text style={styles.giftDesc}>
              Tặng bạn <Text style={styles.voucherText}>voucher giảm 20%</Text>{" "}
              cho lần cứu món ngon đầu tiên quanh khu phố 🌱
            </Text>
          </View>
          <Clock size={14} color={colors.textMuted} style={styles.clockIcon} />
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  giftCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  giftIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: "#EEF2FF",
    alignItems: "center",
    justifyContent: "center",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
  },
  giftTitle: {
    ...typography.h3,
    fontSize: 14.5,
    color: colors.textPrimary,
  },
  greenDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  giftDesc: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 18,
    marginTop: 2,
  },
  voucherText: {
    color: "#B45309",
    fontWeight: "700",
  },
  clockIcon: {
    alignSelf: "flex-start",
  },
});
