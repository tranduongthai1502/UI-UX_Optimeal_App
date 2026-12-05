import React, { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";
import { Eye, EyeOff } from "lucide-react-native";
import { colors, radius, spacing, typography } from "../../theme/tokens";

interface AppInputProps extends TextInputProps {
  label?: string;
  required?: boolean;
  rightActionText?: string;
  onPressRightAction?: () => void;
  rightHintText?: string;
  leftIcon?: React.ReactNode;
  leftPrefix?: React.ReactNode;
  rightAdornment?: React.ReactNode;
  isPassword?: boolean;
  passwordToggleMode?: "text" | "icon";
  error?: string;
  containerStyle?: ViewStyle;
  inputBackgroundColor?: string;
}

export function AppInput({
  label,
  required,
  rightActionText,
  onPressRightAction,
  rightHintText,
  leftIcon,
  leftPrefix,
  rightAdornment,
  isPassword = false,
  passwordToggleMode = "icon",
  error,
  containerStyle,
  inputBackgroundColor = colors.surfaceMuted,
  style,
  ...rest
}: AppInputProps) {
  const [hidden, setHidden] = useState(isPassword);
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {(label || rightActionText || rightHintText) && (
        <View style={styles.labelRow}>
          <Text style={styles.label}>
            {label}
            {required ? <Text style={styles.required}> *</Text> : null}
          </Text>
          {rightActionText && onPressRightAction ? (
            <Pressable onPress={onPressRightAction} hitSlop={8}>
              <Text style={styles.rightAction}>{rightActionText}</Text>
            </Pressable>
          ) : rightHintText ? (
            <Text style={styles.rightHint}>{rightHintText}</Text>
          ) : null}
        </View>
      )}

      <View
        style={[
          styles.inputBox,
          {
            backgroundColor: inputBackgroundColor,
            borderColor: error
              ? colors.danger
              : focused
                ? colors.primary
                : colors.border,
          },
        ]}
      >
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
        {leftPrefix && <View style={styles.leftPrefix}>{leftPrefix}</View>}

        <TextInput
          {...rest}
          secureTextEntry={isPassword ? hidden : rest.secureTextEntry}
          placeholderTextColor={colors.textMuted}
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          style={[styles.input, style]}
        />

        {isPassword && (
          <Pressable
            onPress={() => setHidden((prev) => !prev)}
            hitSlop={8}
            style={styles.eyeButton}
          >
            {passwordToggleMode === "text" ? (
              <Text style={styles.eyeText}>{hidden ? "Hiện" : "Ẩn"}</Text>
            ) : hidden ? (
              <EyeOff size={18} color={colors.textSecondary} />
            ) : (
              <Eye size={18} color={colors.primary} />
            )}
          </Pressable>
        )}

        {rightAdornment}
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs + 2,
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
  },
  required: {
    color: colors.danger,
  },
  rightAction: {
    ...typography.caption,
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },
  rightHint: {
    ...typography.caption,
    color: colors.textMuted,
  },
  inputBox: {
    minHeight: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  leftIcon: {
    justifyContent: "center",
    alignItems: "center",
  },
  leftPrefix: {
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    flex: 1,
    ...typography.body,
    fontSize: 15,
    color: colors.textPrimary,
    paddingVertical: spacing.sm + 2,
  },
  eyeButton: {
    paddingLeft: spacing.xs,
    justifyContent: "center",
  },
  eyeText: {
    ...typography.bodyMedium,
    color: colors.primary,
  },
  errorText: {
    ...typography.caption,
    color: colors.danger,
  },
});
