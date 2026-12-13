import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { MonitorCheck } from "lucide-react-native";
import { AuthScreenProps } from "../../../navigation/authTypes";

import { colors, radius, shadows, spacing, typography } from "../../../theme/tokens";
import { SuccessFeedbackView } from "../components/SuccessFeedbackView";

type Props = AuthScreenProps<"ResetPasswordSuccess">;

/**
 * 01.21 · Đặt lại mật khẩu · Thành công
 */
export function ResetPasswordSuccessScreen({ navigation }: Props) {
  return (
    <SuccessFeedbackView
      topBadgeText="Optimeal Security Guard"
      title="Đổi mật khẩu thành công"
      description="Mật khẩu của bạn đã được cập nhật thành công. Vui lòng đăng nhập lại để tiếp tục đồng hành cùng Optimeal."
      ctaTitle="Đăng nhập ngay"
      onPressCta={() => navigation.replace("Login")}
      infoCard={
        <View style={styles.sessionCard}>
          <MonitorCheck size={18} color={colors.primary} />
          <Text style={styles.sessionText}>
            Tất cả phiên đăng nhập cũ đã được đăng xuất an toàn
          </Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  sessionCard: {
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
  sessionText: {
    flex: 1,
    ...typography.caption,
    fontSize: 12.5,
    color: colors.textPrimary,
    fontWeight: "500",
  },
});
