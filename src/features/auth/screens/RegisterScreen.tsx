import React, { useState } from "react";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowRight,
  Check,
  HandHeart,
  Lock,
  Mail,
  Phone,
  RotateCcw,
  User,
} from "lucide-react-native";
import { AuthScreenProps } from "../../../navigation/authTypes";

import { AppButton } from "../../../shared/components/AppButton";
import { AppInput } from "../../../shared/components/AppInput";
import { colors, radius, shadows, spacing, typography } from "../../../theme/tokens";
import { AuthTopBar } from "../components/AuthTopBar";
import { useDemoStore } from "../../../demo/store";

type Props = AuthScreenProps<"Register">;

/**
 * 01.07 · Đăng ký tài khoản
 */
export function RegisterScreen({ navigation }: Props) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!fullName.trim() || !phone.trim()) {
      setErrorMsg("Vui lòng nhập đầy đủ Họ và tên và Số điện thoại.");
      return;
    }
    if (password.length < 8) {
      setErrorMsg("Mật khẩu cần ít nhất 8 ký tự.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Mật khẩu xác nhận chưa trùng khớp.");
      return;
    }
    if (!agreed) {
      setErrorMsg("Vui lòng đồng ý với Điều khoản sử dụng của Optimeal.");
      return;
    }
    setErrorMsg(null);
    useDemoStore.getState().setProfileName(fullName.trim());
    Keyboard.dismiss();
    navigation.navigate("OtpVerification", {
      flow: "register",
      phoneDisplay: `+84 ${phone.trim()}`,
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AuthTopBar
        title="Đăng Ký Tài Khoản"
        onBack={() => navigation.goBack()}
        rightVariant="profile"
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Banner cộng đồng */}
          <View style={styles.promoCard}>
            <View style={styles.promoThumb}>
              <Image
                source={require("../../../../assets/optimeal-logo.png")}
                style={styles.promoLogo}
                resizeMode="contain"
              />
            </View>
            <View style={styles.flex}>
              <Text style={styles.promoTag}>CỘNG ĐỒNG OPTIMEAL</Text>
              <Text style={styles.promoTitle} numberOfLines={1}>
                Cùng giải cứu thực phẩm ngon
              </Text>
              <Text style={styles.promoSub}>
                Hơn 12.000+ bữa ăn được trao tặng mỗi tuần
              </Text>
            </View>
          </View>

          <View style={styles.headingBlock}>
            <Text style={styles.heading}>Tạo tài khoản</Text>
            <Text style={styles.subHeading}>
              Bắt đầu hành trình giảm lãng phí thực phẩm cùng xóm giềng
            </Text>
          </View>

          <View style={styles.formFields}>
            <AppInput
              label="Họ và tên"
              required
              placeholder="Nguyễn Văn A"
              value={fullName}
              onChangeText={setFullName}
              leftIcon={<User size={18} color={colors.textMuted} />}
              inputBackgroundColor={colors.surface}
            />

            <AppInput
              label="Số điện thoại"
              required
              placeholder="987 654 321"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
              leftIcon={<Phone size={18} color={colors.textMuted} />}
              leftPrefix={
                <View style={styles.countryChip}>
                  <Text style={styles.countryText}>+84</Text>
                </View>
              }
              inputBackgroundColor={colors.surface}
            />

            <AppInput
              label="Email"
              rightHintText="Tùy chọn"
              placeholder="ban@vidu.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              leftIcon={<Mail size={18} color={colors.textMuted} />}
              inputBackgroundColor={colors.surface}
            />

            <AppInput
              label="Mật khẩu"
              required
              placeholder="Ít nhất 8 ký tự"
              value={password}
              onChangeText={setPassword}
              isPassword
              leftIcon={<Lock size={18} color={colors.textMuted} />}
              inputBackgroundColor={colors.surface}
            />

            <AppInput
              label="Xác nhận mật khẩu"
              required
              placeholder="Nhập lại mật khẩu"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              isPassword
              leftIcon={<RotateCcw size={18} color={colors.textMuted} />}
              inputBackgroundColor={colors.surface}
            />
          </View>

          <Pressable
            onPress={() => setAgreed((prev) => !prev)}
            style={styles.termsRow}
          >
            <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
              {agreed && <Check size={14} color="#FFFFFF" strokeWidth={3} />}
            </View>
            <Text style={styles.termsText}>
              Tôi đồng ý với{" "}
              <Text style={styles.termsHighlight}>Điều khoản sử dụng</Text> và{" "}
              <Text style={styles.termsHighlight}>Chính sách</Text> của Optimeal
            </Text>
          </Pressable>

          {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

          <AppButton
            title="Đăng ký"
            onPress={handleSubmit}
            rightIcon={<ArrowRight size={18} color={colors.textInverse} />}
          />

          <View style={styles.treeBadge}>
            <HandHeart size={15} color={colors.primary} />
            <Text style={styles.treeText}>
              Cứ mỗi tài khoản mới = 1 cây xanh cam kết gieo mầm
            </Text>
          </View>

          <View style={styles.bottomLoginRow}>
            <Text style={styles.mutedText}>Đã có tài khoản? </Text>
            <Pressable onPress={() => navigation.navigate("Login")} hitSlop={6}>
              <Text style={styles.loginLink}>Đăng nhập</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F9FBFA" },
  flex: { flex: 1 },
  scroll: {
    padding: spacing.xl,
    gap: spacing.lg,
    paddingBottom: spacing["3xl"],
  },
  promoCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: "#F0F6F3",
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.primarySoft,
  },
  promoThumb: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    ...shadows.card,
  },
  promoLogo: { width: 34, height: 34 },
  promoTag: {
    fontSize: 10.5,
    fontWeight: "700",
    color: colors.primary,
    letterSpacing: 0.4,
  },
  promoTitle: {
    ...typography.h3,
    fontSize: 15,
    color: colors.textPrimary,
    marginTop: 1,
  },
  promoSub: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 1,
  },
  headingBlock: {
    gap: 4,
  },
  heading: {
    ...typography.h1,
    fontSize: 24,
    color: colors.textPrimary,
  },
  subHeading: {
    ...typography.body,
    color: colors.textSecondary,
  },
  formFields: {
    gap: spacing.md,
  },
  countryChip: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  countryText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.primary,
  },
  termsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  termsText: {
    flex: 1,
    ...typography.caption,
    fontSize: 12.5,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  termsHighlight: {
    color: colors.primary,
    fontWeight: "700",
  },
  errorText: {
    ...typography.caption,
    color: colors.danger,
    fontWeight: "600",
  },
  treeBadge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    backgroundColor: "#EEF2FF",
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
  },
  treeText: {
    ...typography.caption,
    color: colors.textPrimary,
    fontWeight: "500",
  },
  bottomLoginRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  mutedText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  loginLink: {
    ...typography.h3,
    color: colors.primary,
    fontWeight: "700",
  },
});
