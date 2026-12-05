import React, { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { ArrowRight, Heart, RefreshCw, ShieldCheck } from "lucide-react-native";
import { AuthScreenProps } from "../../../navigation/authTypes";

import { AppButton } from "../../../shared/components/AppButton";
import { AppInput } from "../../../shared/components/AppInput";
import { colors, radius, shadows, spacing, typography } from "../../../theme/tokens";

type Props = AuthScreenProps<"Login">;

/**
 * 01.05 · Đăng nhập
 */
export function LoginScreen({ navigation }: Props) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = () => {
    if (!identifier.trim()) {
      setErrorMsg("Vui lòng nhập số điện thoại hoặc email.");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Mật khẩu cần tối thiểu 6 ký tự.");
      return;
    }
    setErrorMsg(null);
    navigation.replace("LoginSuccess");
  };

  return (
    <LinearGradient colors={["#E9F7EE", "#F7FBF8"]} style={styles.gradient}>
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.flex}
        >
          <ScrollView
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Logo Badge */}
            <View style={styles.headerBlock}>
              <View style={styles.logoCircle}>
                <View style={styles.logoBars}>
                  <View
                    style={[styles.bar, { backgroundColor: colors.primary }]}
                  />
                  <View
                    style={[
                      styles.bar,
                      { backgroundColor: colors.accentOrange },
                    ]}
                  />
                  <View
                    style={[styles.bar, { backgroundColor: colors.danger }]}
                  />
                </View>
                <Image
                  source={require("../../../../assets/optimeal-logo.png")}
                  style={styles.miniLogo}
                  resizeMode="contain"
                />
                <View style={styles.syncBadge}>
                  <RefreshCw size={11} color="#FFFFFF" />
                </View>
              </View>

              <Text style={styles.title}>Đăng nhập</Text>
              <Text style={styles.subtitle}>
                Tham gia mạng lưới giải cứu thực phẩm và sẻ chia{"\n"}yêu thương
              </Text>
            </View>

            {/* Form Card */}
            <View style={styles.formCard}>
              <AppInput
                label="Số điện thoại hoặc email"
                placeholder="Nhập số điện thoại hoặc email"
                value={identifier}
                onChangeText={setIdentifier}
                autoCapitalize="none"
                keyboardType="email-address"
                inputBackgroundColor="#F1F5F9"
              />

              <AppInput
                label="Mật khẩu"
                placeholder="Nhập mật khẩu"
                value={password}
                onChangeText={setPassword}
                isPassword
                passwordToggleMode="text"
                rightActionText="Quên mật khẩu?"
                onPressRightAction={() => navigation.navigate("ForgotPassword")}
                inputBackgroundColor="#F1F5F9"
              />

              <View style={styles.securityNote}>
                <ShieldCheck size={16} color={colors.primary} />
                <Text style={styles.securityNoteText}>
                  Mật khẩu có tối thiểu 6 ký tự để bảo mật tài khoản của bạn.
                </Text>
              </View>

              {errorMsg ? (
                <Text style={styles.errorText}>{errorMsg}</Text>
              ) : null}

              <AppButton
                title="Đăng nhập"
                onPress={handleLogin}
                rightIcon={<ArrowRight size={18} color={colors.textInverse} />}
              />

              <View style={styles.registerRow}>
                <Text style={styles.mutedText}>Nếu chưa có tài khoản, </Text>
                <Pressable
                  onPress={() => navigation.navigate("Register")}
                  hitSlop={6}
                >
                  <Text style={styles.registerLink}>Đăng ký</Text>
                </Pressable>
              </View>

              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>Hoặc đăng nhập bằng</Text>
                <View style={styles.dividerLine} />
              </View>

              <View style={styles.socialRow}>
                <Pressable
                  onPress={() => navigation.replace("LoginSuccess")}
                  style={({ pressed }) => [
                    styles.socialBtn,
                    pressed && { opacity: 0.8 },
                  ]}
                >
                  <Text style={styles.googleG}>G</Text>
                  <Text style={styles.socialLabel}>Google</Text>
                </Pressable>

                <Pressable
                  onPress={() => navigation.replace("LoginSuccess")}
                  style={({ pressed }) => [
                    styles.socialBtn,
                    pressed && { opacity: 0.8 },
                  ]}
                >
                  <Text style={styles.appleGlyph}></Text>
                  <Text style={styles.socialLabel}>Apple</Text>
                </Pressable>
              </View>
            </View>

            {/* Impact Green Card */}
            <View style={styles.impactBanner}>
              <View style={styles.impactHeart}>
                <Heart size={18} color={colors.primary} fill={colors.primary} />
              </View>
              <View style={styles.flex}>
                <Text style={styles.impactTitle}>
                  Mỗi lần cứu món, ngập tràn nụ cười
                </Text>
                <Text style={styles.impactBody}>
                  Hơn 12.500 bữa ăn chất lượng đã được san sẻ trong tuần này.
                </Text>
              </View>
            </View>

            {/* Terms Footer */}
            <Text style={styles.termsText}>
              Bằng việc tiếp tục, bạn đồng ý với{" "}
              <Text style={styles.termsLink}>Điều khoản dịch vụ</Text> và{" "}
              <Text style={styles.termsLink}>Chính sách bảo mật</Text> của
              Optimeal.
            </Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safe: { flex: 1 },
  flex: { flex: 1 },
  scroll: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing["2xl"],
    gap: spacing.lg,
  },
  headerBlock: {
    alignItems: "center",
    gap: spacing.xs + 2,
  },
  logoCircle: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: colors.surface,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    marginBottom: spacing.xs,
    ...shadows.card,
  },
  logoBars: {
    gap: 4,
  },
  bar: {
    width: 14,
    height: 5,
    borderRadius: 2,
  },
  miniLogo: {
    width: 24,
    height: 28,
  },
  syncBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    ...typography.h1,
    fontSize: 27,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },
  formCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl,
    gap: spacing.md + 2,
    ...shadows.card,
  },
  securityNote: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
  },
  securityNoteText: {
    flex: 1,
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 17,
  },
  errorText: {
    ...typography.caption,
    color: colors.danger,
    fontWeight: "600",
  },
  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  mutedText: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textSecondary,
  },
  registerLink: {
    ...typography.caption,
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  socialRow: {
    flexDirection: "row",
    gap: spacing.md,
  },
  socialBtn: {
    flex: 1,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: "#F1F5F9",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
  },
  googleG: {
    fontSize: 17,
    fontWeight: "800",
    color: "#EA4335",
  },
  appleGlyph: {
    fontSize: 18,
    color: colors.textPrimary,
  },
  socialLabel: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
  },
  impactBanner: {
    backgroundColor: "#D6F3E0",
    borderRadius: radius.lg,
    padding: spacing.md + 2,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  impactHeart: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#BBF7D0",
    alignItems: "center",
    justifyContent: "center",
  },
  impactTitle: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    fontWeight: "700",
  },
  impactBody: {
    ...typography.caption,
    color: colors.primaryDark,
    marginTop: 2,
  },
  termsText: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 18,
  },
  termsLink: {
    color: colors.primary,
    fontWeight: "600",
  },
});
