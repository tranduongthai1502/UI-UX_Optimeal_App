import React, { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import {
  ArrowRight,
  BadgeCheck,
  Camera,
  CheckCircle2,
  ChevronDown,
  Clock,
  Coffee,
  Croissant,
  HandHeart,
  Heart,
  Leaf,
  MapPin,
  Navigation,
  ShieldCheck,
  Store,
  User,
  Users,
} from "lucide-react-native";
import { AuthScreenProps } from "../../../navigation/authTypes";

import { AppButton } from "../../../shared/components/AppButton";
import { AppInput } from "../../../shared/components/AppInput";
import { ProgressStepsBar } from "../../../shared/components/ProgressStepsBar";
import type { UserRole } from "../../../shared/types/domain";
import { colors, radius, shadows, spacing, typography } from "../../../theme/tokens";
import { AuthTopBar } from "../components/AuthTopBar";
import { useAuthStore } from "../store/authStore";
import { useDemoStore } from "../../../demo/store";

type Props = AuthScreenProps<"ProfileSetup">;

const HOUSEHOLD_OPTIONS = [
  "1 người (Độc thân)",
  "2 - 4 người (Gia đình nhỏ)",
  "Trên 4 người",
];

const STORE_TAGS = ["Siêu thị mini", "Quán chay", "Cà phê & Trà"];

/**
 * 01.12 · Hoàn tất hồ sơ · Cửa hàng/Đối tác
 * 01.13 · Hoàn tất hồ sơ · Cá nhân/Hộ gia đình
 */
export function ProfileSetupScreen({ navigation }: Props) {
  const selectedRole = useAuthStore((s) => s.selectedRole);
  const setRole = useAuthStore((s) => s.setRole);

  const isIndividual = selectedRole === "individual";

  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [fullName, setFullName] = useState(useDemoStore.getState().profileName);
  const [storeName, setStoreName] = useState("Boulangerie Sài Gòn Artisan");
  const [address, setAddress] = useState(
    "124 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP. HCM",
  );
  const [household, setHousehold] = useState(HOUSEHOLD_OPTIONS[1]);
  const [selectedStoreTag, setSelectedStoreTag] = useState<string>(
    "Tiệm bánh ngọt & Bánh mì",
  );
  const [commitmentEnabled, setCommitmentEnabled] = useState(true);
  const [timeWindow, setTimeWindow] = useState(
    isIndividual ? "18:00 - 20:30" : "19:30 - 21:00",
  );

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const toggleTimeWindow = () => {
    if (isIndividual) {
      setTimeWindow((prev) =>
        prev === "18:00 - 20:30" ? "11:30 - 13:30" : "18:00 - 20:30",
      );
    } else {
      setTimeWindow((prev) =>
        prev === "19:30 - 21:00" ? "20:00 - 22:00" : "19:30 - 21:00",
      );
    }
  };

  const switchRole = (role: UserRole) => {
    setRole(role);
    setTimeWindow(role === "individual" ? "18:00 - 20:30" : "19:30 - 21:00");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AuthTopBar
        title="Profile Setup"
        onBack={() => navigation.goBack()}
        rightVariant={isIndividual ? "quad" : "logo"}
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <ProgressStepsBar
          stepLabel="Bước 2/3: Hoàn tất hồ sơ"
          progressPercent={65}
          rightText="65% Hoàn thành"
          highlightRightPill
          showLeafIcon
        />

        {/* Segmented Role Switcher khớp 01.12 & 01.13 */}
        <View style={styles.roleSwitcher}>
          <Pressable
            onPress={() => switchRole("individual")}
            style={[
              styles.switchTab,
              selectedRole === "individual" && styles.switchTabActive,
            ]}
          >
            <User
              size={14}
              color={
                selectedRole === "individual" ? "#FFFFFF" : colors.textSecondary
              }
            />
            <Text
              style={[
                styles.switchTabText,
                selectedRole === "individual" && styles.switchTabTextActive,
              ]}
            >
              Cá nhân
            </Text>
          </Pressable>

          <Pressable
            onPress={() => switchRole("merchant")}
            style={[
              styles.switchTab,
              selectedRole === "merchant" && styles.switchTabActive,
            ]}
          >
            <Store
              size={14}
              color={
                selectedRole === "merchant" ? "#FFFFFF" : colors.textSecondary
              }
            />
            <Text
              style={[
                styles.switchTabText,
                selectedRole === "merchant" && styles.switchTabTextActive,
              ]}
              numberOfLines={2}
            >
              Cửa hàng / Đối tác
            </Text>
          </Pressable>

          <Pressable
            onPress={() => switchRole("charity_kitchen")}
            style={[
              styles.switchTab,
              selectedRole === "charity_kitchen" && styles.switchTabActive,
            ]}
          >
            <HandHeart
              size={14}
              color={
                selectedRole === "charity_kitchen"
                  ? "#FFFFFF"
                  : colors.textSecondary
              }
            />
            <Text
              style={[
                styles.switchTabText,
                selectedRole === "charity_kitchen" &&
                  styles.switchTabTextActive,
              ]}
            >
              Bếp từ thiện
            </Text>
          </Pressable>
        </View>

        {/* Intro Info Card */}
        <View
          style={[
            styles.introBanner,
            isIndividual
              ? { backgroundColor: "#ECFDF5" }
              : { backgroundColor: "#F1F5F9" },
          ]}
        >
          <View style={styles.introIconCircle}>
            <BadgeCheck size={20} color={colors.primary} />
          </View>
          <View style={styles.flex}>
            <Text style={styles.introTitle}>
              {isIndividual
                ? "Thông tin cá nhân & Gia đình"
                : selectedRole === "charity_kitchen"
                  ? "Thông tin bếp thiện nguyện"
                  : "Thông tin cửa hàng của bạn"}
            </Text>
            <Text style={styles.introDesc}>
              {isIndividual
                ? "Giúp Optimeal gợi ý các túi thực phẩm cứu trợ tươi ngon, khẩu phần và khoảng cách phù hợp nhất quanh bạn mỗi ngày."
                : "Giúp cộng đồng xung quanh dễ dàng nhận diện và cùng bạn giảm thiểu lãng phí thực phẩm tươi ngon mỗi ngày."}
            </Text>
          </View>
        </View>

        {/* Upload Image Card */}
        <View style={styles.sectionBlock}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {isIndividual
                ? "Ảnh đại diện & Xác thực hồ sơ"
                : "Ảnh mặt tiền & Giấy phép VSATTP"}
            </Text>
            <Text style={styles.sectionHint}>Đã chọn 1 ảnh</Text>
          </View>

          <View style={styles.uploadCard}>
            <View style={styles.previewThumb}>
              {photoUri ? (
                <Image source={{ uri: photoUri }} style={styles.previewImg} />
              ) : (
                <View style={styles.previewPlaceholder}>
                  {isIndividual ? (
                    <User size={28} color={colors.primary} />
                  ) : (
                    <Store size={28} color={colors.primary} />
                  )}
                </View>
              )}
              <View style={styles.approvedPill}>
                <CheckCircle2 size={10} color="#FFFFFF" />
                <Text style={styles.approvedText}>Đã duyệt</Text>
              </View>
            </View>

            <View style={styles.flex}>
              <View style={styles.uploadTitleRow}>
                <Camera size={16} color={colors.primary} />
                <Text style={styles.uploadTitle}>
                  {isIndividual
                    ? "Tải ảnh đại diện"
                    : "Tải thêm ảnh / Giấy phép"}
                </Text>
              </View>
              <Text style={styles.uploadDesc}>
                {isIndividual
                  ? "Tải ảnh chân dung rõ nét hoặc chọn ảnh đại diện từ bộ sưu tập có sẵn."
                  : "Ảnh chụp rõ biển hiệu hoặc chứng nhận cơ sở đủ điều kiện VSATTP"}
              </Text>
              <Pressable onPress={pickImage} hitSlop={6}>
                <Text style={styles.pickLibraryLink}>Chọn từ thư viện →</Text>
              </Pressable>
            </View>
          </View>
        </View>

        {/* Role-specific inputs */}
        {isIndividual ? (
          <>
            <AppInput
              label="Họ và tên"
              required
              value={fullName}
              onChangeText={setFullName}
              leftIcon={<User size={18} color={colors.textMuted} />}
              rightAdornment={<CheckCircle2 size={18} color={colors.primary} />}
              inputBackgroundColor={colors.surface}
            />

            <View style={styles.sectionBlock}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                  Khẩu phần gia đình{" "}
                  <Text style={{ color: colors.danger }}>*</Text>
                </Text>
                <Text style={styles.mutedCaption}>Tối ưu lượng món</Text>
              </View>

              <View style={styles.selectBox}>
                <View style={styles.selectIconOrange}>
                  <Users size={18} color="#B45309" />
                </View>
                <View style={styles.flex}>
                  <Text style={styles.selectTitle}>{household}</Text>
                  <Text style={styles.selectSub}>
                    Nhận thông báo các túi thực phẩm vừa đủ cho bữa tối
                  </Text>
                </View>
                <ChevronDown size={18} color={colors.textSecondary} />
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.chipsRow}
              >
                {HOUSEHOLD_OPTIONS.map((opt) => {
                  const active = household === opt;
                  return (
                    <Pressable
                      key={opt}
                      onPress={() => setHousehold(opt)}
                      style={[styles.chip, active && styles.chipActive]}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          active && styles.chipTextActive,
                        ]}
                      >
                        {opt}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>
          </>
        ) : (
          <>
            <AppInput
              label={
                selectedRole === "charity_kitchen"
                  ? "Tên bếp ăn / Tổ chức"
                  : "Tên thương hiệu / Cửa hàng"
              }
              required
              value={storeName}
              onChangeText={setStoreName}
              leftIcon={<Store size={18} color={colors.textMuted} />}
              rightAdornment={<CheckCircle2 size={18} color={colors.primary} />}
              inputBackgroundColor={colors.surface}
            />

            <View style={styles.sectionBlock}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Ngành hàng kinh doanh</Text>
                <Text style={styles.mutedCaption}>Chọn lĩnh vực chính</Text>
              </View>

              <View style={styles.selectBox}>
                <View style={styles.selectIconOrange}>
                  <Croissant size={18} color="#92400E" />
                </View>
                <View style={styles.flex}>
                  <Text style={styles.selectTitle}>{selectedStoreTag}</Text>
                  <Text style={styles.selectSub}>
                    Bánh ngọt, bánh mì artisan, sandwich trong ngày
                  </Text>
                </View>
                <ChevronDown size={18} color={colors.textSecondary} />
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.chipsRow}
              >
                {STORE_TAGS.map((tag) => {
                  const active = selectedStoreTag === tag;
                  return (
                    <Pressable
                      key={tag}
                      onPress={() => setSelectedStoreTag(tag)}
                      style={[styles.chip, active && styles.chipActive]}
                    >
                      {tag === "Cà phê & Trà" ? (
                        <Coffee size={13} color={colors.textSecondary} />
                      ) : (
                        <Leaf size={13} color={colors.primary} />
                      )}
                      <Text
                        style={[
                          styles.chipText,
                          active && styles.chipTextActive,
                        ]}
                      >
                        {tag}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>
          </>
        )}

        {/* Địa chỉ */}
        <View style={styles.sectionBlock}>
          <AppInput
            label={
              isIndividual ? "Khu vực / Địa chỉ nhận món" : "Địa chỉ kinh doanh"
            }
            required
            value={address}
            onChangeText={setAddress}
            multiline
            leftIcon={<MapPin size={18} color={colors.primary} />}
            inputBackgroundColor={colors.surface}
          />
          <View style={styles.geoHintRow}>
            <Navigation size={13} color={colors.primary} />
            <Text style={styles.geoHintText}>
              Định vị chính xác trên bản đồ cộng đồng FoodShare
            </Text>
          </View>
        </View>

        {/* Khung giờ */}
        <View style={styles.timeCard}>
          <View style={styles.timeHeader}>
            <View style={styles.timeIconOrange}>
              <Clock size={18} color="#B45309" />
            </View>
            <Text style={styles.timeTitle}>
              {isIndividual
                ? "Khung giờ nhận món thuận tiện"
                : "Khung giờ mở bán thanh lý"}
            </Text>
            <View style={styles.eveningPill}>
              <Text style={styles.eveningText}>Khuyên dùng buổi tối</Text>
            </View>
          </View>

          <View style={styles.timeBodyBox}>
            <Clock size={18} color={colors.primary} />
            <View style={styles.flex}>
              <Text style={styles.timeBig}>{timeWindow}</Text>
              <Text style={styles.timeSub}>
                {isIndividual
                  ? "Thời điểm các cửa hàng bắt đầu mở bán túi cứu trợ"
                  : "Thời điểm chuẩn bị đóng quầy bánh tươi"}
              </Text>
            </View>
            <Pressable onPress={toggleTimeWindow} style={styles.changeTimeBtn}>
              <Text style={styles.changeTimeText}>Đổi giờ</Text>
            </Pressable>
          </View>

          <View style={styles.estimateRow}>
            <Text style={styles.estimateLabel}>
              {isIndividual ? "Nhu cầu trung bình:" : "Ước tính trung bình:"}
            </Text>
            <Text style={styles.estimateVal}>
              {isIndividual
                ? "1 - 2 Túi Bất Ngờ / ngày"
                : "6 - 12 Túi Bất Ngờ / ngày"}
            </Text>
          </View>
        </View>

        {/* Cam kết Switch */}
        <View
          style={[
            styles.commitCard,
            isIndividual && { backgroundColor: "#ECFDF5" },
          ]}
        >
          <View style={styles.commitIcon}>
            {isIndividual ? (
              <Heart size={18} color={colors.primary} />
            ) : (
              <ShieldCheck size={18} color={colors.primary} />
            )}
          </View>
          <View style={styles.flex}>
            <Text style={styles.commitTitle}>
              {isIndividual
                ? "Cam kết không lãng phí thực phẩm"
                : "Cam kết An toàn Vệ sinh Thực phẩm"}
            </Text>
            <Text style={styles.commitDesc}>
              {isIndividual
                ? "Tôi cam kết nhận đúng hẹn và sử dụng trọn vẹn các phần thực phẩm đã giải cứu để chung tay bảo vệ môi trường."
                : "Mọi phần bánh giải cứu đều nguyên vẹn chất lượng, thơm ngon và tuân thủ tuyệt đối quy định an toàn thực phẩm."}
            </Text>
          </View>
          <Switch
            value={commitmentEnabled}
            onValueChange={setCommitmentEnabled}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor="#FFFFFF"
          />
        </View>

        {/* CO2 Impact Note */}
        <View style={styles.co2Banner}>
          <Heart size={16} color="#C2410C" fill="#C2410C" />
          <Text style={styles.co2Text}>
            {isIndividual ? (
              <>
                Mỗi tuần bạn sẽ giúp giảm hơn{" "}
                <Text style={{ fontWeight: "700" }}>12kg CO2</Text> thông qua
                việc giải cứu 3-5 túi thực phẩm tươi.
              </>
            ) : (
              <>
                Tiệm bánh của bạn sẽ giúp giảm hơn{" "}
                <Text style={{ fontWeight: "700" }}>45kg CO2</Text> mỗi tuần
                thông qua việc phân phối túi cứu trợ.
              </>
            )}
          </Text>
        </View>

        <AppButton
          title="Hoàn tất hồ sơ"
          onPress={() => {
            if (isIndividual && !fullName.trim()) return;
            if (isIndividual)
              useDemoStore.getState().setProfileName(fullName.trim());
            navigation.navigate("Permissions");
          }}
          rightIcon={<ArrowRight size={18} color={colors.textInverse} />}
        />

        <Pressable
          onPress={() => navigation.navigate("Permissions")}
          style={styles.saveDraftBtn}
        >
          <Text style={styles.saveDraftText}>
            Lưu bản nháp và hoàn thiện sau
          </Text>
        </Pressable>
      </ScrollView>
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
  roleSwitcher: {
    flexDirection: "row",
    backgroundColor: "#EFF4F2",
    borderRadius: radius.full,
    padding: 4,
    gap: 4,
  },
  switchTab: {
    flex: 1,
    minHeight: 40,
    borderRadius: radius.full,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingHorizontal: spacing.sm,
  },
  switchTabActive: {
    backgroundColor: colors.primary,
  },
  switchTabText: {
    fontSize: 11.5,
    fontWeight: "600",
    color: colors.textSecondary,
    textAlign: "center",
  },
  switchTabTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  introBanner: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    flexDirection: "row",
    gap: spacing.md,
  },
  introIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#BBF7D0",
    alignItems: "center",
    justifyContent: "center",
  },
  introTitle: {
    ...typography.h3,
    fontSize: 15.5,
    color: colors.textPrimary,
  },
  introDesc: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 18,
    marginTop: 3,
  },
  sectionBlock: {
    gap: spacing.sm,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
  },
  sectionHint: {
    ...typography.caption,
    fontWeight: "600",
    color: colors.primary,
  },
  mutedCaption: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  uploadCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    ...shadows.card,
  },
  previewThumb: {
    width: 86,
    height: 86,
    borderRadius: radius.md,
    backgroundColor: "#E6F4EA",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  previewImg: { width: "100%", height: "100%" },
  previewPlaceholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  approvedPill: {
    position: "absolute",
    bottom: 6,
    left: 6,
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: "rgba(20, 108, 67, 0.9)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  approvedText: {
    fontSize: 9.5,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  uploadTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
  },
  uploadTitle: {
    ...typography.bodyMedium,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  uploadDesc: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 17,
    marginTop: 2,
  },
  pickLibraryLink: {
    ...typography.caption,
    fontWeight: "700",
    color: colors.primary,
    marginTop: 6,
  },
  selectBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selectIconOrange: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: "#FEF3C7",
    alignItems: "center",
    justifyContent: "center",
  },
  selectTitle: {
    ...typography.bodyMedium,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  selectSub: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  chipsRow: {
    gap: spacing.sm,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 3,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  chipText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: "600",
  },
  chipTextActive: {
    color: colors.primary,
    fontWeight: "700",
  },
  geoHintRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  geoHintText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  timeCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadows.card,
  },
  timeHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  timeIconOrange: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#FEF3C7",
    alignItems: "center",
    justifyContent: "center",
  },
  timeTitle: {
    flex: 1,
    ...typography.bodyMedium,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  eveningPill: {
    backgroundColor: "#FDE68A",
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  eveningText: {
    fontSize: 10.5,
    fontWeight: "700",
    color: "#92400E",
  },
  timeBodyBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  timeBig: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.textPrimary,
  },
  timeSub: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  changeTimeBtn: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 3,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  changeTimeText: {
    ...typography.caption,
    fontWeight: "700",
    color: colors.primary,
  },
  estimateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  estimateLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  estimateVal: {
    ...typography.caption,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  commitCard: {
    backgroundColor: "#F1F5F9",
    borderRadius: radius.lg,
    padding: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  commitIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#BBF7D0",
    alignItems: "center",
    justifyContent: "center",
  },
  commitTitle: {
    ...typography.bodyMedium,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  commitDesc: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 17,
    marginTop: 2,
  },
  co2Banner: {
    backgroundColor: "#FFEDD5",
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  co2Text: {
    flex: 1,
    ...typography.caption,
    color: "#7C2D12",
    lineHeight: 18,
  },
  saveDraftBtn: {
    alignSelf: "center",
    paddingVertical: spacing.xs,
  },
  saveDraftText: {
    ...typography.caption,
    fontWeight: "600",
    color: colors.textSecondary,
  },
});
