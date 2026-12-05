import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  ArrowRight,
  Contact,
  KeyRound,
  RotateCcw,
  ShieldCheck,
} from "lucide-react-native";
import { AuthScreenProps } from "../../../navigation/authTypes";

import { AppButton } from "../../../shared/components/AppButton";
import { AppInput } from "../../../shared/components/AppInput";
import { colors, radius, spacing, typography } from "../../../theme/tokens";
import { AuthTopBar } from "../components/AuthTopBar";

type Props = AuthScreenProps<"ForgotPassword">;

/**
 * 01.18 · Quên mật khẩu
 */
export function ForgotPasswordScreen({ navigation }: Props) {
  const [contact, setContact] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSendOtp = () => {
    if (!contact.trim()) {
      setErrorMsg("Vui lòng nhập số điện thoại hoặc email.");
      return;
    }
    setErrorMsg(null);
    navigation.navigate("OtpVerification", {
      flow: "resetPassword",
      phoneDisplay: contact.trim(),
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AuthTopBar
        title="Quên Mật Khẩu"
        onBack={() => navigation.goBack()}
        rightVariant="profile"
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroIconWrap}>
          <View style={styles.outerCircle}>
            <RotateCcw size={30} color={colors.primary} />
          </View>
          <View style={styles.keyBadge}>
            <KeyRound size={15} color={colors.textPrimary} />
          </View>
        </View>

        <View style={styles.titleBlock}>
          <Text style={styles.title}>Quên mật khẩu?</Text>
          <Text style={styles.subtitle}>
            Nhập số điện thoại hoặc email để nhận{"\n"}mã OTP khôi phục mật
            khẩu.
          </Text>
        </View>

        <AppInput
          label="Thông tin xác thực"
          placeholder="Số điện thoại hoặc email"
          value={contact}
          onChangeText={setContact}
          autoCapitalize="none"
          leftIcon={<Contact size={18} color={colors.textSecondary} />}
          inputBackgroundColor={colors.surface}
          error={errorMsg ?? undefined}
        />

        <View style={styles.securityBox}>
          <ShieldCheck
            size={18}
            color={colors.primary}
            style={{ marginTop: 2 }}
          />
          <View style={styles.flex}>
            <Text style={styles.securityTitle}>Bảo mật tài khoản Optimeal</Text>
            <Text style={styles.securityDesc}>
              Mã xác minh có hiệu lực trong 60 giây và không bao giờ được chia
              sẻ với bất kỳ ai.
            </Text>
          </View>
        </View>

        <AppButton
          title="Gửi mã OTP"
          onPress={handleSendOtp}
          rightIcon={<ArrowRight size={18} color={colors.textInverse} />}
        />

        <Pressable
          onPress={() => navigation.navigate("Login")}
          style={styles.backToLogin}
        >
          <ArrowLeft size={16} color={colors.primary} />
          <Text style={styles.backToLoginText}>Quay lại đăng nhập</Text>
        </Pressable>

        <View style={styles.supportRow}>
          <Text style={styles.supportMuted}>Cần hỗ trợ? </Text>
          <Pressable hitSlop={6}>
            <Text style={styles.supportLink}>Liên hệ hỗ trợ khách hàng</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FAFBF9" },
  flex: { flex: 1 },
  scroll: {
    padding: spacing.xl,
    gap: spacing.xl,
  },
  heroIconWrap: {
    alignSelf: "center",
    marginTop: spacing.md,
  },
  outerCircle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: "#ECFDF5",
    borderWidth: 6,
    borderColor: "#BBF7D0",
    alignItems: "center",
    justifyContent: "center",
  },
  keyBadge: {
    position: "absolute",
    bottom: -4,
    right: -4,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.accentOrange,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  titleBlock: {
    alignItems: "center",
    gap: spacing.sm,
  },
  title: {
    ...typography.h1,
    fontSize: 26,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 21,
  },
  securityBox: {
    flexDirection: "row",
    gap: spacing.md,
    backgroundColor: "#F1F5F9",
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  securityTitle: {
    ...typography.bodyMedium,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  securityDesc: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 18,
    marginTop: 2,
  },
  backToLogin: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs + 2,
  },
  backToLoginText: {
    ...typography.h3,
    fontSize: 15,
    color: colors.primary,
  },
  supportRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  supportMuted: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textSecondary,
  },
  supportLink: {
    ...typography.caption,
    fontSize: 13,
    fontWeight: "600",
    color: "#92400E",
    textDecorationLine: "underline",
  },
});
