import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Camera, Minus, Plus } from 'lucide-react-native';
import { AppButton, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, radius, spacing, typography } from '../../../theme';
import { BatchUnit, FoodCategory } from '../../../shared/types';
import { RootStackParamList } from '../../../app/navigation/types';
import { PinStepHeader } from '../components/PinStepHeader';
import { useMapRescueStore } from '../store/mapRescueStore';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const CATEGORIES: { key: FoodCategory; title: string; sub: string }[] = [
  { key: 'produce', title: 'Rau củ quả sạch', sub: 'Nông sản, trái cây tươi' },
  { key: 'cooked_meal', title: 'Cơm & Suất ăn nóng', sub: 'Bếp ăn chế biến sẵn' },
  { key: 'dry_goods', title: 'Đồ khô & Đóng gói', sub: 'Mì, gạo, bánh dinh dưỡng' },
  { key: 'fresh_raw', title: 'Thực phẩm tươi sống', sub: 'Sữa, trứng, đông lạnh' },
];

const UNITS: { key: BatchUnit; label: string }[] = [
  { key: 'suat', label: 'Suất' },
  { key: 'phan', label: 'Phần' },
  { key: 'kg', label: 'kg' },
  { key: 'thung', label: 'Thùng' },
];

export function PinBatchStep2Screen() {
  const navigation = useNavigation<NavProp>();
  const draft = useMapRescueStore((s) => s.draft);
  const updateDraft = useMapRescueStore((s) => s.updateDraft);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Ghim Mẻ Mới • Thông Tin" onBack={() => navigation.goBack()} />
      <PinStepHeader currentStep={2} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.overline}>BƯỚC 2 / 3 • CHI TIẾT MẺ THỰC PHẨM</Text>
          <StatusBadge label="Đang nhập" tone="info" />
        </View>

        <Text style={styles.label}>Tiêu đề mẻ cứu trợ *</Text>
        <TextInput
          value={draft.title}
          onChangeText={(title) => updateDraft({ title })}
          placeholder="Đặt tên ngắn gọn, rõ ràng để người nhận dễ tìm thấy"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />

        <Text style={styles.label}>Chọn danh mục nhóm thực phẩm (Bắt buộc)</Text>
        <View style={styles.catGrid}>
          {CATEGORIES.map((c) => {
            const active = draft.category === c.key;
            return (
              <Pressable
                key={c.key}
                onPress={() => updateDraft({ category: c.key })}
                style={[styles.catCard, active && styles.catCardActive]}
              >
                <Text style={[styles.catTitle, active && styles.catTitleActive]}>
                  {c.title}
                </Text>
                <Text style={styles.catSub}>{c.sub}</Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.label}>Quy mô / Số lượng mẻ *</Text>
        <View style={styles.qtyRow}>
          <Pressable
            onPress={() =>
              updateDraft({ quantityTotal: Math.max(1, draft.quantityTotal - 5) })
            }
            style={styles.qtyBtn}
          >
            <Minus size={16} color={colors.textPrimary} />
          </Pressable>
          <Text style={styles.qtyVal}>{draft.quantityTotal}</Text>
          <Pressable
            onPress={() => updateDraft({ quantityTotal: draft.quantityTotal + 5 })}
            style={styles.qtyBtn}
          >
            <Plus size={16} color={colors.textPrimary} />
          </Pressable>
        </View>

        <View style={styles.unitsRow}>
          {UNITS.map((u) => {
            const active = draft.unit === u.key;
            return (
              <Pressable
                key={u.key}
                onPress={() => updateDraft({ unit: u.key })}
                style={[styles.unitChip, active && styles.unitChipActive]}
              >
                <Text style={[styles.unitText, active && styles.unitTextActive]}>
                  {u.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={styles.estimateText}>
          Số lượng này tương đương giúp đỡ ~{Math.max(10, Math.round(draft.quantityTotal * 0.8))} hộ khó khăn
        </Text>

        <Text style={styles.label}>Ảnh chụp thực tế (1 - 4 ảnh)</Text>
        <View style={styles.photoRow}>
          <View style={styles.photoPreview}>
            <Text style={styles.photoPreviewText}>1/4 ảnh</Text>
          </View>
          <Pressable
            onPress={() => updateDraft({ images: ['mock-photo-1'] })}
            style={styles.addPhotoBtn}
          >
            <Camera size={20} color={colors.primary} />
            <Text style={styles.addPhotoText}>Thêm ảnh mới</Text>
          </Pressable>
        </View>

        <Text style={styles.label}>Ngày phát & Khung giờ nhận</Text>
        <View style={styles.timeRow}>
          <TextInput
            value={draft.pickupStartTime}
            onChangeText={(pickupStartTime) => updateDraft({ pickupStartTime })}
            style={[styles.input, { flex: 1 }]}
            placeholder="14:00"
          />
          <Text style={styles.timeDash}>–</Text>
          <TextInput
            value={draft.pickupEndTime}
            onChangeText={(pickupEndTime) => updateDraft({ pickupEndTime })}
            style={[styles.input, { flex: 1 }]}
            placeholder="17:30"
          />
        </View>

        <Text style={styles.label}>Ghi chú bảo quản</Text>
        <TextInput
          value={draft.storageNotes}
          onChangeText={(storageNotes) => updateDraft({ storageNotes })}
          multiline
          style={[styles.input, { minHeight: 72, textAlignVertical: 'top' }]}
        />

        <View style={styles.footerBtns}>
          <AppButton
            title="Quay lại"
            variant="secondary"
            onPress={() => navigation.goBack()}
            style={{ flex: 1 }}
          />
          <AppButton
            title="Tiếp tục: Xác nhận"
            onPress={() => navigation.navigate('PinBatchStep3')}
            style={{ flex: 1.6 }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing['3xl'] },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  overline: { ...typography.overline, color: colors.primary },
  label: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 14,
    color: colors.textPrimary,
  },
  catGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  catCard: {
    width: '48%',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  catCardActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  catTitle: { fontSize: 13, fontWeight: '700', color: colors.textPrimary },
  catTitleActive: { color: colors.primaryDark },
  catSub: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    backgroundColor: colors.surface,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyVal: { fontSize: 18, fontWeight: '700', color: colors.textPrimary, minWidth: 36, textAlign: 'center' },
  unitsRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm },
  unitChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  unitChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  unitText: { fontSize: 12, fontWeight: '600', color: colors.textSecondary },
  unitTextActive: { color: '#FFFFFF' },
  estimateText: { fontSize: 12, color: colors.primary, fontWeight: '600', marginTop: 6 },
  photoRow: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  photoPreview: {
    width: 84,
    height: 84,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoPreviewText: { fontSize: 12, fontWeight: '700', color: colors.primaryDark },
  addPhotoBtn: {
    flex: 1,
    height: 84,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: colors.surface,
  },
  addPhotoText: { fontSize: 12, fontWeight: '700', color: colors.primary },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  timeDash: { fontSize: 16, color: colors.textSecondary },
  footerBtns: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xl },
});
