import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  KeyRound,
  Lock,
  Shield,
} from "lucide-react-native";
import { AuthScreenProps } from "../../../navigation/authTypes";

import { AppButton } from "../../../shared/components/AppButton";
import { AppInput } from "../../../shared/components/AppInput";
import { colors, radius, spacing, typography } from "../../../theme/tokens";
import { AuthTopBar } from "../components/AuthTopBar";

type Props = AuthScreenProps<"CreateNewPassword">;

/**
 * 01.20 · Tạo mật khẩu mới
 */
export function CreateNewPasswordScreen({ navigation }: Props) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const strength = useMemo(() => {
    if (!password)
      return { level: 0, label: "Chưa nhập", color: colors.border };
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Za-z]/.test(password) && /\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    if (password.length >= 12) score++;
    if (score <= 1) return { level: 1, label: "Yếu", color: colors.danger };
    if (score === 2)
      return { level: 2, label: "Trung bình", color: colors.accentOrange };
    if (score === 3)
      return { level: 3, label: "Khá mạnh", color: colors.primary };
    return { level: 4, label: "Rất mạnh", color: colors.primaryDark };
  }, [password]);

  const handleConfirm = () => {
    if (password.length < 8) {
      setErrorMsg("Mật khẩu mới cần tối thiểu 8 ký tự.");
      return;
    }
    if (password !== confirm) {
      setErrorMsg("Xác nhận mật khẩu chưa trùng khớp.");
      return;
    }
    setErrorMsg(null);
    navigation.replace("ResetPasswordSuccess");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AuthTopBar
        title="Tạo Mật Khẩu Mới"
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
            <Lock size={28} color={colors.primary} />
          </View>
          <View style={styles.keyBadge}>
            <KeyRound size={14} color={colors.textPrimary} />
          </View>
        </View>

        <View style={styles.titleBlock}>
          <Text style={styles.title}>Tạo mật khẩu mới</Text>
          <Text style={styles.subtitle}>
            Vui lòng nhập mật khẩu mới có ít nhất 8 ký tự để bảo vệ tài khoản
            cứu trợ thức ăn của bạn.
          </Text>
        </View>

        <View style={styles.fields}>
          <AppInput
            label="Mật khẩu mới"
            rightHintText={strength.label}
            placeholder="Tối thiểu 8 ký tự"
            value={password}
            onChangeText={setPassword}
            isPassword
            leftIcon={<Lock size={18} color={colors.textMuted} />}
            inputBackgroundColor={colors.surface}
          />

          {/* Strength 4 segments */}
          <View style={styles.strengthRow}>
            {[1, 2, 3, 4].map((seg) => (
              <View
                key={seg}
                style={[
                  styles.strengthBar,
                  {
                    backgroundColor:
                      seg <= strength.level ? strength.color : colors.border,
                  },
                ]}
              />
            ))}
          </View>

          <View style={styles.ruleRow}>
            <CheckCircle2
              size={14}
              color={
                strength.level >= 2 ? colors.primary : colors.textSecondary
              }
            />
            <Text style={styles.ruleText}>
              Bao gồm chữ cái, số và ký tự đặc biệt
            </Text>
          </View>

          <AppInput
            label="Xác nhận mật khẩu mới"
            placeholder="Nhập lại mật khẩu mới"
            value={confirm}
            onChangeText={setConfirm}
            isPassword
            leftIcon={<Shield size={18} color={colors.textMuted} />}
            inputBackgroundColor={colors.surface}
            error={errorMsg ?? undefined}
          />
        </View>

        <View style={styles.tipCard}>
          <View style={styles.tipIcon}>
            <BadgeCheck size={18} color={colors.primary} />
          </View>
          <View style={styles.flex}>
            <Text style={styles.tipTitle}>Mẹo bảo vệ thực phẩm cứu trợ</Text>
            <Text style={styles.tipBody}>
              Đảm bảo mật khẩu không trùng khớp với số điện thoại hoặc ngày sinh
              để tài khoản nhận túi quà bất ngờ luôn an toàn.
            </Text>
          </View>
        </View>

        <AppButton
          title="Xác nhận"
          onPress={handleConfirm}
          rightIcon={<ArrowRight size={18} color={colors.textInverse} />}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FAFBF9" },
  flex: { flex: 1 },
  scroll: {
    padding: spacing.xl,
    gap: spacing.lg,
  },
  heroIconWrap: {
    alignSelf: "center",
    marginTop: spacing.xs,
  },
  outerCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: "#BBF7D0",
    borderWidth: 6,
    borderColor: "#DCFCE7",
    alignItems: "center",
    justifyContent: "center",
  },
  keyBadge: {
    position: "absolute",
    bottom: -2,
    right: -4,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.accentOrange,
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
  fields: {
    gap: spacing.sm + 2,
  },
  strengthRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: 2,
  },
  strengthBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  ruleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
    marginBottom: spacing.xs,
  },
  ruleText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  tipCard: {
    flexDirection: "row",
    gap: spacing.md,
    backgroundColor: "#F1F5F9",
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  tipIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#E6F4EA",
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
});
