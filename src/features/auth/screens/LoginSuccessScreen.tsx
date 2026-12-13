import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Smartphone } from "lucide-react-native";
import { AuthScreenProps } from "../../../navigation/authTypes";

import { colors, radius, shadows, spacing, typography } from "../../../theme/tokens";
import { SuccessFeedbackView } from "../components/SuccessFeedbackView";
import { useAuthStore } from "../store/authStore";

type Props = AuthScreenProps<"LoginSuccess">;

/**
 * 01.06 · Đăng nhập · Thành công
 */
export function LoginSuccessScreen({ navigation: _navigation }: Props) {
  const loginMock = useAuthStore((s) => s.loginMock);
  const [seconds, setSeconds] = useState(2);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);
    const redirect = setTimeout(() => loginMock("individual"), 2000);
    return () => {
      clearInterval(interval);
      clearTimeout(redirect);
    };
  }, [loginMock]);

  return (
    <SuccessFeedbackView
      topBadgeText="Optimeal • Đăng nhập an toàn"
      title="Đăng nhập thành công!"
      description="Chào mừng bạn quay trở lại! Cùng tiếp tục hành trình giảm lãng phí thực phẩm."
      ctaTitle="Vào trang chủ ngay"
      onPressCta={() => loginMock("individual")}
      countdownText={`Tự động chuyển tiếp sau ${seconds} giây...`}
      infoCard={
        <View style={styles.deviceCard}>
          <Smartphone size={18} color={colors.primary} />
          <Text style={styles.deviceText}>
            Phiên đăng nhập mới từ thiết bị này đã được xác thực an toàn
          </Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  deviceCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md + 2,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  deviceText: {
    flex: 1,
    ...typography.caption,
    fontSize: 12.5,
    color: colors.textPrimary,
    fontWeight: "500",
    lineHeight: 18,
  },
});
