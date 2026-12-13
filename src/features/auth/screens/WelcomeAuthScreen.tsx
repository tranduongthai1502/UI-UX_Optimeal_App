import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { AppButton } from "../../../shared/components/AppButton";
import { colors, spacing, typography } from "../../../theme/tokens";
import { useAuthStore } from "../store/authStore";

/**
 * Màn hình Chào mừng / Đăng nhập nhanh (Module 1: 01.01 - 01.21)
 * Thành viên 1 phụ trách mở rộng đầy đủ 21 màn hình theo PROJECT CK UI_UX.
 */
export function WelcomeAuthScreen() {
  const loginMock = useAuthStore((s) => s.loginMock);

  return (
    <LinearGradient
      colors={[colors.primary, colors.primaryDark]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.logoCard}>
            <Image
              source={require("../../../../assets/optimeal-logo.png")}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.brand}>
            <Text style={styles.brandAccent}>O</Text>ptimeal
          </Text>
          <Text style={styles.tagline}>Cứu thực phẩm – Kết nối cộng đồng</Text>
          <Text style={styles.subtitle}>
            Hơn 12,400 suất ăn đã được giải cứu tại Sài Gòn • Hà Nội • Đà Nẵng
          </Text>
        </View>

        <View style={styles.actions}>
          <AppButton
            title="Vào ứng dụng (Demo Cá nhân)"
            onPress={() => loginMock("individual")}
            variant="secondary"
          />
          <AppButton
            title="Vào ứng dụng (Bếp ăn từ thiện)"
            onPress={() => loginMock("charity_kitchen")}
            variant="outline"
          />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: {
    flex: 1,
    padding: spacing["2xl"],
    justifyContent: "space-between",
  },
  hero: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.md,
  },
  logoCard: {
    width: 128,
    height: 128,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  logo: { width: 92, height: 92 },
  brand: { fontSize: 34, fontWeight: "800", color: colors.textInverse },
  brandAccent: { color: colors.accentOrange },
  tagline: { ...typography.h2, color: colors.textInverse, textAlign: "center" },
  subtitle: {
    ...typography.body,
    color: "rgba(255,255,255,0.85)",
    textAlign: "center",
    marginTop: spacing.xs,
  },
  actions: { gap: spacing.md },
});
