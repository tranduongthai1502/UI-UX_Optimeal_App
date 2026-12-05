import React, { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowRight, Leaf, Pencil, ShieldCheck } from "lucide-react-native";
import { AuthScreenProps } from "../../../navigation/authTypes";

import { AppButton } from "../../../shared/components/AppButton";
import { colors, radius, spacing, typography } from "../../../theme/tokens";
import { AuthTopBar } from "../components/AuthTopBar";
import { OtpCodeSection } from "../components/OtpCodeSection";

type Props = AuthScreenProps<"OtpVerification">;

const DEMO_VALID_OTP = "123456";

/**
 * 01.08 · Xác thực tài khoản · OTP demo 123456; mã khác hiển thị trạng thái lỗi.
 * 01.19 · Khôi phục mật khẩu · Mã OTP không hợp lệ
 */
export function OtpVerificationScreen({ navigation, route }: Props) {
  const { flow, phoneDisplay } = route.params;
  const isResetFlow = flow === "resetPassword";

  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(isResetFlow ? 45 : 44);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleDigit = (digit: string) => {
    // Sau khi xác nhận mã sai, lần gõ tiếp theo bắt đầu một mã mới.
    setCode((prev) => (error ? digit : (prev + digit).slice(0, 6)));
    setError(null);
  };

  const handleChangeCode = (value: string) => {
    setCode(value.replace(/\D/g, "").slice(0, 6));
    setError(null);
  };

  const handleBackspace = () => {
    setError(null);
    setCode((prev) => prev.slice(0, -1));
  };

  const handleVerify = () => {
    if (code.length < 6) {
      setError("Vui lòng nhập đủ 6 chữ số. Mã dùng thử là 123456.");
      return;
    }
    if (code !== DEMO_VALID_OTP) {
      setError("Mã không đúng. Hãy xóa hoặc nhập lại mã dùng thử 123456.");
      return;
    }
    setError(null);
    if (isResetFlow) {
      navigation.replace("CreateNewPassword");
    } else {
      navigation.replace("RegisterSuccess");
    }
  };

  const handleResend = () => {
    setSecondsLeft(45);
    setCode("");
    setError(null);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AuthTopBar
        title={isResetFlow ? "Otp Đặt Lại Mật Khẩu" : "Otp Verification"}
        onBack={() => navigation.goBack()}
        rightVariant={isResetFlow ? "profile" : "logo"}
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {isResetFlow ? (
          <View style={styles.shieldHeader}>
            <View style={styles.shieldRing}>
              <ShieldCheck size={28} color={colors.primary} />
            </View>
            <View style={styles.miniBadge}>
              <ShieldCheck size={12} color="#B45309" />
            </View>
          </View>
        ) : (
          <View style={styles.securityHeaderRow}>
            <View style={styles.greenShieldPill}>
              <Leaf size={13} color={colors.primary} fill={colors.primary} />
              <Text style={styles.greenShieldText}>
                Bảo vệ thực phẩm & Cộng đồng
              </Text>
            </View>
            <View style={styles.encryptRow}>
              <ShieldCheck size={13} color={colors.textSecondary} />
              <Text style={styles.encryptText}>Bảo mật 256-bit</Text>
            </View>
          </View>
        )}

        <View style={[styles.titleBlock, isResetFlow && styles.centeredBlock]}>
          <Text style={styles.title}>Nhập mã xác thực</Text>
          {isResetFlow ? (
            <>
              <Text style={[styles.subtitle, styles.textCenter]}>
                Dùng mã 123456 để thử khôi phục mật khẩu cho
              </Text>
              <Text style={styles.phoneBold}>
                {phoneDisplay || "(+84) 98*** *239"}
              </Text>
            </>
          ) : (
            <View style={styles.phoneRow}>
              <Text style={styles.subtitle}>
                Nhập mã dùng thử 123456 để xác thực số điện thoại{" "}
                <Text style={styles.phoneBold}>
                  {phoneDisplay || "+84 912 ••• 678"}
                </Text>
              </Text>
              <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
                <Pencil size={15} color={colors.primary} />
              </Pressable>
            </View>
          )}
          <Text style={styles.demoDescription}>
            Bản dùng thử dùng dữ liệu ảo, không gửi SMS. Nhập 123456 rồi bấm Xác
            nhận.
          </Text>
          <Pressable
            onPress={() => {
              setCode(DEMO_VALID_OTP);
              setError(null);
            }}
            style={styles.demoHint}
          >
            <Text style={styles.demoHintText}>
              Chạm để điền nhanh mã hợp lệ (123456)
            </Text>
          </Pressable>
        </View>

        <OtpCodeSection
          code={code}
          error={error}
          secondsLeft={secondsLeft}
          showSubLabels={isResetFlow}
          onPressDigit={handleDigit}
          onPressBackspace={handleBackspace}
          onChangeCode={handleChangeCode}
          onResend={handleResend}
        />
      </ScrollView>
      <View style={styles.footer}>
        <AppButton
          title="Xác nhận"
          onPress={handleVerify}
          rightIcon={<ArrowRight size={18} color={colors.textInverse} />}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  demoDescription: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
  },
  scroll: {
    padding: spacing.xl,
    gap: spacing.lg,
    paddingBottom: spacing["2xl"],
  },
  securityHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  greenShieldPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 1,
    backgroundColor: "#BBF7D0",
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    borderRadius: radius.full,
  },
  greenShieldText: {
    fontSize: 11.5,
    fontWeight: "700",
    color: colors.primaryDark,
  },
  encryptRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  encryptText: {
    fontSize: 11.5,
    color: colors.textSecondary,
    fontWeight: "500",
  },
  shieldHeader: {
    alignSelf: "center",
    marginTop: spacing.xs,
  },
  shieldRing: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#E6F4EA",
    borderWidth: 6,
    borderColor: "#F0FDF4",
    alignItems: "center",
    justifyContent: "center",
  },
  miniBadge: {
    position: "absolute",
    top: 0,
    right: -4,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#FEF3C7",
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  titleBlock: {
    gap: spacing.xs + 2,
  },
  centeredBlock: {
    alignItems: "center",
  },
  title: {
    ...typography.h1,
    fontSize: 25,
    color: colors.textPrimary,
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  subtitle: {
    flex: 1,
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  textCenter: {
    textAlign: "center",
  },
  phoneBold: {
    ...typography.bodyMedium,
    fontSize: 15,
    color: colors.textPrimary,
    fontWeight: "700",
  },
  demoHint: {
    alignSelf: "flex-start",
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radius.full,
    marginTop: 2,
  },
  demoHintText: {
    fontSize: 11.5,
    fontWeight: "600",
    color: colors.primary,
  },
});
