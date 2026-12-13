import React, { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Map,
  MapPin,
  Sparkles,
  Utensils,
} from "lucide-react-native";
import { AppButton } from "../../../shared/components/AppButton";
import { colors, radius, shadows, spacing, typography } from "../../../theme/tokens";

interface TooltipGuideModalProps {
  visible: boolean;
  onClose: () => void;
}

const GUIDE_STEPS = [
  {
    step: 1,
    badgeText: "Khám phá quanh bạn",
    spotlightLabel: "Tìm nhanh món ăn & bếp 0đ",
    spotlightSub: "Lọc theo bán kính 2km – 5km",
    title: "1. Thanh tìm kiếm & bộ lọc",
    description:
      "Nhập tên món, tiệm bánh hoặc bếp thiện nguyện quanh bạn để xem ngay các túi bất ngờ và suất cơm đang mở.",
    highlightNote: "Hỗ trợ lọc món chay, đồ khô và suất cơm 0đ.",
  },
  {
    step: 2,
    badgeText: "Điểm cứu trợ quanh bạn",
    spotlightLabel: "Điểm cứu trợ quanh bạn",
    spotlightSub: "6 cửa hàng mở phiên",
    title: "2. Bản đồ cứu trợ thông minh",
    description:
      "Xem trực tiếp các tiệm bánh, nhà hàng quanh bán kính 2km đang mở phiên giải cứu với giá giảm từ 50-70% kèm cự ly di chuyển thực tế.",
    highlightNote: "Cập nhật suất ăn theo thời gian thực mỗi 15 phút.",
  },
  {
    step: 3,
    badgeText: "Giữ chỗ & Vé QR 4 số",
    spotlightLabel: "Vé giữ chỗ minh bạch",
    spotlightSub: "Xác thực 2 chiều QR & PIN",
    title: "3. Giữ chỗ & bàn giao an toàn",
    description:
      "Chọn khung giờ nhận món phù hợp, nhận ngay mã QR và mã PIN dự phòng để bàn giao nhanh chóng tại điểm phát.",
    highlightNote: "Vé QR vẫn dùng được cả khi mất kết nối mạng.",
  },
  {
    step: 4,
    badgeText: "Trợ lý Bếp AI",
    spotlightLabel: "Gợi ý thực đơn không lãng phí",
    spotlightSub: "Ưu tiên nguyên liệu sắp hết hạn",
    title: "4. Trợ lý AI cho Bếp ăn",
    description:
      "Quét nguyên liệu bằng camera AI Vision, tự động gợi ý thực đơn 50–200 suất và theo dõi tác động giảm CO₂.",
    highlightNote: "Tối ưu định lượng & cảnh báo hạn dùng trong 24h.",
  },
];

/**
 * 01.17 · Hướng dẫn sử dụng lần đầu (Tooltip Guide 4 bước)
 */
export function TooltipGuideModal({
  visible,
  onClose,
}: TooltipGuideModalProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const closeGuide = () => {
    setStepIndex(0);
    onClose();
  };
  const current = GUIDE_STEPS[stepIndex];

  const handlePrev = () => {
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    if (stepIndex < GUIDE_STEPS.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      closeGuide();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={closeGuide}
    >
      <View style={styles.backdrop}>
        {/* Top Overlay Pills */}
        <View style={styles.topBar}>
          <View style={styles.explorePill}>
            <Compass size={14} color="#6EE7B7" />
            <Text style={styles.exploreText}>Khám phá Optimeal</Text>
          </View>

          <Pressable onPress={closeGuide} style={styles.skipPill} hitSlop={8}>
            <Text style={styles.skipText}>Bỏ qua hướng dẫn</Text>
          </Pressable>
        </View>

        {/* Highlighted Spotlight Target Zone */}
        <View style={styles.spotlightBox}>
          <View style={styles.spotlightPill}>
            {stepIndex === 1 ? (
              <MapPin size={14} color="#FFFFFF" />
            ) : stepIndex === 3 ? (
              <Sparkles size={14} color="#FFFFFF" />
            ) : (
              <Utensils size={14} color="#FFFFFF" />
            )}
            <Text style={styles.spotlightPillText}>
              {current.spotlightLabel}
            </Text>
          </View>

          <View style={styles.spotlightStatusRow}>
            <View style={styles.mintDot} />
            <Text style={styles.spotlightSub}>{current.spotlightSub}</Text>
          </View>
        </View>

        {/* Pointer Arrow */}
        <View style={styles.pointerTriangle} />

        {/* Tooltip Card */}
        <View style={styles.tooltipCard}>
          <View style={styles.stepHeader}>
            <View style={styles.stepLabelRow}>
              <Map size={15} color="#92400E" />
              <Text style={styles.stepText}>
                BƯỚC {current.step}/{GUIDE_STEPS.length}
              </Text>
            </View>

            <View style={styles.dotsRow}>
              {GUIDE_STEPS.map((s, idx) => (
                <View
                  key={s.step}
                  style={[
                    styles.dot,
                    idx === stepIndex ? styles.dotActive : styles.dotIdle,
                  ]}
                />
              ))}
            </View>
          </View>

          <Text style={styles.title}>{current.title}</Text>
          <Text style={styles.desc}>{current.description}</Text>

          <View style={styles.notePill}>
            <CheckCircle2 size={15} color={colors.primary} />
            <Text style={styles.noteText}>{current.highlightNote}</Text>
          </View>

          <View style={styles.actionsRow}>
            <Pressable
              onPress={handlePrev}
              disabled={stepIndex === 0}
              style={[styles.backBtn, stepIndex === 0 && { opacity: 0.4 }]}
            >
              <ArrowLeft size={18} color={colors.textPrimary} />
            </Pressable>

            <View style={{ flex: 1 }}>
              <AppButton
                title={
                  stepIndex === GUIDE_STEPS.length - 1
                    ? "Hoàn tất"
                    : "Tiếp theo"
                }
                onPress={handleNext}
                rightIcon={<ArrowRight size={17} color={colors.textInverse} />}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(26, 36, 46, 0.82)",
    paddingHorizontal: spacing.xl,
    paddingTop: 72,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 42,
  },
  explorePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
    backgroundColor: "rgba(255,255,255,0.16)",
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
  },
  exploreText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  skipPill: {
    backgroundColor: "rgba(255,255,255,0.16)",
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
  },
  skipText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  spotlightBox: {
    height: 146,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: "#F59E0B",
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.md,
  },
  spotlightPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
    backgroundColor: "#784A04",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs + 3,
    borderRadius: radius.full,
  },
  spotlightPillText: {
    fontSize: 12.5,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  spotlightStatusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  mintDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#A7F3D0",
  },
  spotlightSub: {
    fontSize: 12.5,
    fontWeight: "600",
    color: "#E2E8F0",
  },
  pointerTriangle: {
    alignSelf: "center",
    marginTop: 4,
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 10,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: colors.surface,
  },
  tooltipCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl,
    gap: spacing.md,
    ...shadows.floating,
  },
  stepHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  stepLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
  },
  stepText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#92400E",
  },
  dotsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    width: 18,
    backgroundColor: colors.primary,
  },
  dotIdle: {
    width: 6,
    backgroundColor: "#CBD5E1",
  },
  title: {
    ...typography.h2,
    fontSize: 18.5,
    color: colors.textPrimary,
  },
  desc: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 21,
  },
  notePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: "#EEF2FF",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.md,
  },
  noteText: {
    flex: 1,
    fontSize: 12,
    fontWeight: "600",
    color: colors.textPrimary,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginTop: spacing.xs,
  },
  backBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#EEF2FF",
    alignItems: "center",
    justifyContent: "center",
  },
});
