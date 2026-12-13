import React from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { AlertCircle, Clock, Delete, RotateCcw } from "lucide-react-native";
import { colors, radius, shadows, spacing, typography } from "../../../theme/tokens";

interface OtpCodeSectionProps {
  code: string;
  length?: number;
  error?: string | null;
  secondsLeft: number;
  showSubLabels?: boolean;
  onPressDigit: (digit: string) => void;
  onPressBackspace: () => void;
  onResend: () => void;
  onChangeCode: (value: string) => void;
}

const KEYPAD_ROWS = [
  [
    { digit: "1", sub: "" },
    { digit: "2", sub: "ABC" },
    { digit: "3", sub: "DEF" },
  ],
  [
    { digit: "4", sub: "GHI" },
    { digit: "5", sub: "JKL" },
    { digit: "6", sub: "MNO" },
  ],
  [
    { digit: "7", sub: "PQRS" },
    { digit: "8", sub: "TUV" },
    { digit: "9", sub: "WXYZ" },
  ],
];

export function OtpCodeSection({
  code,
  length = 6,
  error,
  secondsLeft,
  showSubLabels = false,
  onPressDigit,
  onPressBackspace,
  onResend,
  onChangeCode,
}: OtpCodeSectionProps) {
  const digits = Array.from({ length }, (_, idx) => code[idx] ?? "");
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <View style={styles.wrapper}>
      {/* 6 ô nhập OTP */}
      <View>
        <View
          style={styles.boxesRow}
          pointerEvents="none"
          accessibilityElementsHidden
        >
          {digits.map((char, idx) => {
            const isLastError = Boolean(error) && idx === length - 1;
            const isActive =
              !error && idx === Math.min(code.length, length - 1);
            return (
              <View
                key={idx}
                style={[
                  styles.otpBox,
                  isActive && styles.otpBoxActive,
                  isLastError && styles.otpBoxError,
                ]}
              >
                <Text
                  style={[styles.otpDigit, isLastError && styles.otpDigitError]}
                >
                  {char}
                </Text>
              </View>
            );
          })}
        </View>
        <TextInput
          accessibilityLabel="Mã xác thực 6 chữ số"
          accessibilityHint="Nhập hoặc dán mã dùng thử 123456; cũng có thể dùng bàn phím số bên dưới"
          value={code}
          onChangeText={onChangeCode}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="one-time-code"
          maxLength={length}
          showSoftInputOnFocus={false}
          caretHidden
          style={styles.codeInput}
        />
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={() => onChangeCode("")}
        style={styles.clearBtn}
      >
        <Text style={styles.resendText}>Xóa toàn bộ mã</Text>
      </Pressable>

      {/* Thông báo lỗi OTP (01.08 / 01.19) */}
      {error ? (
        <View style={styles.errorBanner}>
          <AlertCircle size={15} color={colors.danger} />
          <Text style={styles.errorBannerText}>{error}</Text>
        </View>
      ) : null}

      {/* Đếm ngược gửi lại */}
      <View style={styles.resendBlock}>
        <View style={styles.timerRow}>
          <Clock size={14} color={colors.accentOrange} />
          <Text style={styles.timerLabel}>
            Gửi lại sau{" "}
            <Text style={styles.timerValue}>
              {mm}:{ss}
            </Text>
          </Text>
        </View>
        <Pressable
          onPress={onResend}
          accessibilityRole="button"
          disabled={secondsLeft > 0}
          style={styles.resendBtn}
        >
          {showSubLabels && (
            <RotateCcw
              size={14}
              color={secondsLeft > 0 ? colors.textMuted : colors.primary}
            />
          )}
          <Text
            style={[
              styles.resendText,
              secondsLeft > 0 && styles.resendDisabled,
            ]}
          >
            Gửi lại mã OTP
          </Text>
        </Pressable>
      </View>

      {/* Bàn phím số custom giống 01.08 & 01.19 */}
      <View style={styles.keypadCard}>
        {KEYPAD_ROWS.map((row, rIdx) => (
          <View key={rIdx} style={styles.keypadRow}>
            {row.map((item) => (
              <Pressable
                key={item.digit}
                accessibilityRole="button"
                accessibilityLabel={`Nhập số ${item.digit}`}
                onPress={() => onPressDigit(item.digit)}
                style={({ pressed }) => [
                  styles.keyButton,
                  pressed && styles.keyPressed,
                ]}
              >
                <Text style={styles.keyDigit}>{item.digit}</Text>
                {showSubLabels && item.sub ? (
                  <Text style={styles.keySub}>{item.sub}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>
        ))}

        <View style={styles.keypadRow}>
          <View style={styles.keyGhost} />

          <Pressable
            onPress={() => onPressDigit("0")}
            accessibilityRole="button"
            accessibilityLabel="Nhập số 0"
            style={({ pressed }) => [
              styles.keyButton,
              pressed && styles.keyPressed,
            ]}
          >
            <Text style={styles.keyDigit}>0</Text>
            {showSubLabels ? <Text style={styles.keySub}>+</Text> : null}
          </Pressable>

          <Pressable
            onPress={onPressBackspace}
            accessibilityRole="button"
            accessibilityLabel="Xóa chữ số cuối"
            onLongPress={() => onChangeCode("")}
            style={({ pressed }) => [
              styles.keyButton,
              pressed && styles.keyPressed,
            ]}
          >
            <Delete size={20} color={colors.textPrimary} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  codeInput: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    color: "transparent",
    backgroundColor: "transparent",
    fontSize: 20,
  },
  clearBtn: { alignSelf: "flex-end", paddingVertical: 6 },
  wrapper: {
    gap: spacing.md,
  },
  boxesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  otpBox: {
    flex: 1,
    height: 54,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    ...shadows.card,
  },
  otpBoxActive: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  otpBoxError: {
    backgroundColor: colors.dangerBg,
    borderColor: "#FCA5A5",
  },
  otpDigit: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  otpDigitError: {
    color: colors.danger,
  },
  errorBanner: {
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
    backgroundColor: colors.dangerBg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.full,
  },
  errorBannerText: {
    flexShrink: 1,
    ...typography.caption,
    color: colors.danger,
    fontWeight: "600",
  },
  resendBlock: {
    alignItems: "center",
    gap: spacing.xs,
  },
  timerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  timerLabel: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textSecondary,
  },
  timerValue: {
    fontWeight: "700",
    color: colors.textPrimary,
  },
  resendBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingVertical: 2,
  },
  resendText: {
    ...typography.bodyMedium,
    color: colors.primary,
  },
  resendDisabled: {
    color: colors.textMuted,
  },
  keypadCard: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.xl,
    padding: spacing.sm + 2,
    gap: spacing.sm,
  },
  keypadRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  keyButton: {
    flex: 1,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  keyGhost: {
    flex: 1,
    height: 48,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  keyPressed: {
    backgroundColor: colors.primaryLight,
  },
  keyDigit: {
    fontSize: 19,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  keySub: {
    fontSize: 9,
    fontWeight: "600",
    color: colors.textMuted,
    letterSpacing: 0.8,
  },
});
