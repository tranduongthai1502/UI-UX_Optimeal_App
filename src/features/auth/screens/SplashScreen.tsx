import React, { useEffect } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Circle } from "react-native-svg";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { Heart, Leaf, Sprout } from "lucide-react-native";
import { AuthScreenProps } from "../../../navigation/authTypes";

import { colors, radius, spacing } from "../../../theme/tokens";

type Props = AuthScreenProps<"Splash">;

interface FloatingLeafProps {
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
  size: number;
  delay: number;
  rotateFrom: number;
}

function FloatingLeaf({
  top,
  bottom,
  left,
  right,
  size,
  delay,
  rotateFrom,
}: FloatingLeafProps) {
  const driftY = useSharedValue(0);
  const driftX = useSharedValue(0);
  const rot = useSharedValue(rotateFrom);
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(0.24, { duration: 700 }));
    driftY.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(-14, { duration: 2400, easing: Easing.inOut(Easing.sin) }),
          withTiming(10, { duration: 2400, easing: Easing.inOut(Easing.sin) }),
        ),
        -1,
        true,
      ),
    );
    driftX.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(8, { duration: 2800, easing: Easing.inOut(Easing.sin) }),
          withTiming(-8, { duration: 2800, easing: Easing.inOut(Easing.sin) }),
        ),
        -1,
        true,
      ),
    );
    rot.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(rotateFrom + 16, {
            duration: 2600,
            easing: Easing.inOut(Easing.quad),
          }),
          withTiming(rotateFrom - 10, {
            duration: 2600,
            easing: Easing.inOut(Easing.quad),
          }),
        ),
        -1,
        true,
      ),
    );
  }, [delay, driftX, driftY, opacity, rot, rotateFrom]);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateY: driftY.value },
      { translateX: driftX.value },
      { rotate: `${rot.value}deg` },
    ],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.floatingLeaf, { top, bottom, left, right }, style]}
    >
      <Leaf size={size} color="#A7F3D0" fill="rgba(167, 243, 208, 0.35)" />
    </Animated.View>
  );
}

/**
 * 01.01 · Chào mừng (Animated Splash Screen)
 * Hiệu ứng Reanimated 60fps: lá bay nền, logo bật nảy + thở nhẹ, tim đập,
 * vòng quay eco-spinner mượt mà và chuyển cảnh sang Onboarding (01.02).
 */
export function SplashScreen({ navigation }: Props) {
  const badgeY = useSharedValue(-24);
  const badgeOpacity = useSharedValue(0);

  const logoScale = useSharedValue(0.45);
  const logoOpacity = useSharedValue(0);
  const logoFloat = useSharedValue(0);
  const haloScale = useSharedValue(0.88);
  const haloOpacity = useSharedValue(0.35);

  const heartScale = useSharedValue(1);

  const wordmarkY = useSharedValue(24);
  const wordmarkOpacity = useSharedValue(0);
  const taglineY = useSharedValue(20);
  const taglineOpacity = useSharedValue(0);
  const descriptionY = useSharedValue(16);
  const descriptionOpacity = useSharedValue(0);
  const footerOpacity = useSharedValue(0);

  const spinnerRotate = useSharedValue(0);
  const rippleScale = useSharedValue(0.92);
  const rippleOpacity = useSharedValue(0.6);

  const dotPulse = useSharedValue(1);
  const screenOpacity = useSharedValue(1);

  useEffect(() => {
    badgeOpacity.value = withDelay(100, withTiming(1, { duration: 550 }));
    badgeY.value = withDelay(
      100,
      withSpring(0, { damping: 14, stiffness: 120 }),
    );

    logoOpacity.value = withDelay(180, withTiming(1, { duration: 500 }));
    logoScale.value = withDelay(
      180,
      withSpring(1, { damping: 11, stiffness: 135 }),
    );

    logoFloat.value = withDelay(
      650,
      withRepeat(
        withSequence(
          withTiming(-7, { duration: 1500, easing: Easing.inOut(Easing.sin) }),
          withTiming(4, { duration: 1500, easing: Easing.inOut(Easing.sin) }),
        ),
        -1,
        true,
      ),
    );

    haloScale.value = withRepeat(
      withSequence(
        withTiming(1.12, { duration: 1600, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.92, { duration: 1600, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
      true,
    );
    haloOpacity.value = withRepeat(
      withSequence(
        withTiming(0.55, { duration: 1600 }),
        withTiming(0.22, { duration: 1600 }),
      ),
      -1,
      true,
    );

    heartScale.value = withDelay(
      450,
      withRepeat(
        withSequence(
          withTiming(1.18, { duration: 420, easing: Easing.out(Easing.quad) }),
          withTiming(1, { duration: 480, easing: Easing.inOut(Easing.quad) }),
          withTiming(1.12, { duration: 360 }),
          withTiming(1, { duration: 900 }),
        ),
        -1,
        false,
      ),
    );

    wordmarkOpacity.value = withDelay(380, withTiming(1, { duration: 550 }));
    wordmarkY.value = withDelay(
      380,
      withSpring(0, { damping: 15, stiffness: 110 }),
    );
    taglineOpacity.value = withDelay(620, withTiming(1, { duration: 550 }));
    taglineY.value = withDelay(
      620,
      withSpring(0, { damping: 16, stiffness: 110 }),
    );
    descriptionOpacity.value = withDelay(850, withTiming(1, { duration: 600 }));
    descriptionY.value = withDelay(
      850,
      withSpring(0, { damping: 17, stiffness: 105 }),
    );
    footerOpacity.value = withDelay(1100, withTiming(1, { duration: 650 }));

    spinnerRotate.value = withRepeat(
      withTiming(360, { duration: 1400, easing: Easing.linear }),
      -1,
      false,
    );

    rippleScale.value = withRepeat(
      withSequence(
        withTiming(1.38, { duration: 1200, easing: Easing.out(Easing.quad) }),
        withTiming(0.92, { duration: 0 }),
      ),
      -1,
      false,
    );
    rippleOpacity.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 1200 }),
        withTiming(0.55, { duration: 0 }),
      ),
      -1,
      false,
    );

    dotPulse.value = withRepeat(
      withSequence(
        withTiming(1.35, { duration: 750 }),
        withTiming(0.95, { duration: 750 }),
      ),
      -1,
      true,
    );

    const fadeTimer = setTimeout(() => {
      screenOpacity.value = withTiming(0.15, { duration: 320 });
    }, 2600);

    const navTimer = setTimeout(() => {
      navigation.replace("Onboarding");
    }, 2900);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(navTimer);
    };
  }, [
    badgeOpacity,
    badgeY,
    dotPulse,
    haloOpacity,
    haloScale,
    heartScale,
    logoFloat,
    logoOpacity,
    logoScale,
    navigation,
    rippleOpacity,
    rippleScale,
    screenOpacity,
    spinnerRotate,
    wordmarkOpacity,
    wordmarkY,
    taglineOpacity,
    taglineY,
    descriptionOpacity,
    descriptionY,
    footerOpacity,
  ]);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: screenOpacity.value,
  }));

  const topPillStyle = useAnimatedStyle(() => ({
    opacity: badgeOpacity.value,
    transform: [{ translateY: badgeY.value }],
  }));

  const logoCardStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }, { translateY: logoFloat.value }],
  }));

  const haloStyle = useAnimatedStyle(() => ({
    opacity: haloOpacity.value,
    transform: [{ scale: haloScale.value }],
  }));

  const heartStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  const wordmarkStyle = useAnimatedStyle(() => ({
    opacity: wordmarkOpacity.value,
    transform: [{ translateY: wordmarkY.value }],
  }));

  const taglineStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
    transform: [{ translateY: taglineY.value }],
  }));

  const descriptionStyle = useAnimatedStyle(() => ({
    opacity: descriptionOpacity.value,
    transform: [{ translateY: descriptionY.value }],
  }));

  const footerStyle = useAnimatedStyle(() => ({
    opacity: footerOpacity.value,
  }));

  const spinnerStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${spinnerRotate.value}deg` }],
  }));

  const rippleStyle = useAnimatedStyle(() => ({
    opacity: rippleOpacity.value,
    transform: [{ scale: rippleScale.value }],
  }));

  const dotStyle = useAnimatedStyle(() => ({
    transform: [{ scale: dotPulse.value }],
  }));

  return (
    <SafeAreaView style={styles.outer} edges={["top", "bottom"]}>
      <LinearGradient
        colors={["#176B45", "#115837", "#0A3E26"]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.85, y: 1 }}
        style={styles.gradient}
      >
        <Pressable
          style={styles.pressable}
          onPress={() => navigation.replace("Onboarding")}
        >
          <Animated.View style={[styles.flex, containerStyle]}>
            {/* Lá xanh bay lơ lửng tạo chiều sâu */}
            <FloatingLeaf
              top={170}
              left={42}
              size={22}
              delay={150}
              rotateFrom={-20}
            />
            <FloatingLeaf
              top={235}
              right={34}
              size={26}
              delay={320}
              rotateFrom={15}
            />
            <FloatingLeaf
              bottom={250}
              right={52}
              size={20}
              delay={220}
              rotateFrom={-35}
            />
            <FloatingLeaf
              bottom={195}
              left={58}
              size={24}
              delay={420}
              rotateFrom={25}
            />

            <View style={styles.safe}>
              {/* Top pill */}
              <Animated.View style={[styles.topPill, topPillStyle]}>
                <Leaf size={14} color="#A7F3D0" fill="#A7F3D0" />
                <Text style={styles.topPillText}>
                  CỘNG ĐỒNG SỐNG XANH VIỆT NAM
                </Text>
              </Animated.View>

              {/* Center Brand Hero */}
              <View style={styles.heroCenter}>
                <View style={styles.logoStage}>
                  <Animated.View style={[styles.logoHalo, haloStyle]} />
                  <Animated.View style={[styles.logoCard, logoCardStyle]}>
                    <Image
                      source={require("../../../../assets/optimeal-logo.png")}
                      style={styles.logoImage}
                      resizeMode="contain"
                    />
                    <View style={styles.heartPill}>
                      <Animated.View style={heartStyle}>
                        <Heart
                          size={14}
                          color={colors.danger}
                          fill={colors.danger}
                        />
                      </Animated.View>
                      <Text style={styles.heartPillText}>100% Tận Tâm</Text>
                    </View>
                  </Animated.View>
                </View>

                <View style={styles.brandCopy}>
                  <Animated.Text style={[styles.brandWordmark, wordmarkStyle]}>
                    <Text style={styles.brandAccentO}>O</Text>ptimeal
                  </Animated.Text>
                  <Animated.Text style={[styles.tagline, taglineStyle]}>
                    Cứu thực phẩm – Kết nối cộng đồng
                  </Animated.Text>
                  <Animated.Text style={[styles.subtitle, descriptionStyle]}>
                    Mỗi bữa ăn chia sẻ là một nụ cười lan tỏa và{"\n"}một phần
                    thức ăn được trân quý.
                  </Animated.Text>
                </View>
              </View>

              {/* Bottom Spinner & Impact Pill */}
              <Animated.View style={[styles.bottomArea, footerStyle]}>
                <View style={styles.spinnerStage}>
                  <Animated.View style={[styles.spinnerRipple, rippleStyle]} />
                  <Animated.View style={[styles.spinnerRing, spinnerStyle]}>
                    <Svg width={56} height={56} viewBox="0 0 56 56">
                      <Circle
                        cx={28}
                        cy={28}
                        r={23}
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth={3.5}
                        fill="none"
                      />
                      <Circle
                        cx={28}
                        cy={28}
                        r={23}
                        stroke="#A7F3D0"
                        strokeWidth={3.5}
                        strokeDasharray="44 105"
                        strokeLinecap="round"
                        fill="none"
                      />
                    </Svg>
                  </Animated.View>
                  <View style={styles.spinnerCore}>
                    <Sprout size={20} color="#FFFFFF" />
                  </View>
                </View>

                <Text style={styles.readyText}>
                  Sẵn sàng gieo yêu thương cùng Optimeal!
                </Text>
                <Text style={styles.citiesText}>
                  Sài Gòn • Hà Nội • Đà Nẵng
                </Text>

                <View style={styles.impactPill}>
                  <Animated.View style={[styles.impactDot, dotStyle]} />
                  <Text style={styles.impactText}>
                    Hơn 12,400 suất ăn đã được giải cứu
                  </Text>
                </View>
              </Animated.View>
            </View>
          </Animated.View>
        </Pressable>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  outer: { flex: 1, backgroundColor: "#F8F8FE" },
  gradient: { flex: 1, marginBottom: 48 },
  pressable: { flex: 1 },
  flex: { flex: 1 },
  safe: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing["2xl"],
    paddingVertical: spacing.xl,
  },
  floatingLeaf: {
    position: "absolute",
  },
  topPill: {
    marginTop: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
    backgroundColor: "rgba(255,255,255,0.14)",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs + 3,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
  },
  topPillText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.7,
    color: "#ECFDF5",
  },
  heroCenter: {
    alignItems: "center",
    gap: spacing["2xl"],
  },
  logoStage: {
    alignItems: "center",
    justifyContent: "center",
  },
  logoHalo: {
    position: "absolute",
    width: 216,
    height: 216,
    borderRadius: 44,
    backgroundColor: "rgba(167, 243, 208, 0.22)",
  },
  logoCard: {
    width: 190,
    height: 190,
    borderRadius: 34,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
    alignItems: "center",
    justifyContent: "center",
  },
  logoImage: {
    width: 140,
    height: 140,
    marginBottom: 8,
  },
  heartPill: {
    position: "absolute",
    bottom: -14,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: spacing.md + 2,
    paddingVertical: 5,
    borderRadius: radius.full,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    elevation: 4,
  },
  heartPillText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  brandCopy: {
    alignItems: "center",
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  brandWordmark: {
    fontSize: 34,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },
  brandAccentO: {
    color: colors.accentOrange,
  },
  tagline: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 13.5,
    lineHeight: 20,
    color: "rgba(236, 253, 245, 0.86)",
    textAlign: "center",
  },
  bottomArea: {
    alignItems: "center",
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  spinnerStage: {
    width: 60,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xs,
  },
  spinnerRipple: {
    position: "absolute",
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: "rgba(167, 243, 208, 0.45)",
  },
  spinnerRing: {
    position: "absolute",
  },
  spinnerCore: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  readyText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  citiesText: {
    fontSize: 12.5,
    color: "rgba(236, 253, 245, 0.78)",
  },
  impactPill: {
    marginTop: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: "rgba(255,255,255,0.14)",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs + 3,
    borderRadius: radius.full,
  },
  impactDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FDE68A",
  },
  impactText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#ECFDF5",
  },
});
