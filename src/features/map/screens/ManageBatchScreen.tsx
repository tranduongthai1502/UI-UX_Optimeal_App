import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Minus, Plus, Trash2 } from 'lucide-react-native';
import { AppButton, AppCard, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, radius, spacing, typography } from '../../../theme';
import { FoodCategory } from '../../../shared/types';
import { RootStackParamList } from '../../../app/navigation/types';
import { formatUnitLabel, useMapRescueStore } from '../store/mapRescueStore';

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type RouteP = RouteProp<RootStackParamList, 'ManageBatch'>;

export function ManageBatchScreen() {
  const navigation = useNavigation<NavProp>();
  const { params } = useRoute<RouteP>();
  const batch = useMapRescueStore((s) =>
    s.batches.find((b) => b.id === params.batchId)
  );
  const updateBatch = useMapRescueStore((s) => s.updateBatch);
  const deleteBatch = useMapRescueStore((s) => s.deleteBatch);

  const [title, setTitle] = useState(batch?.title ?? '');
  const [category, setCategory] = useState<FoodCategory>(batch?.category ?? 'produce');
  const [qty, setQty] = useState(batch?.quantityRemaining ?? 45);
  const [notes, setNotes] = useState(batch?.storageNotes ?? '');

  if (!batch) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <AppHeader title="Quản lý mẻ" onBack={() => navigation.goBack()} />
        <View style={styles.center}>
          <Text style={styles.empty}>Mẻ thực phẩm không tồn tại hoặc đã bị xóa.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleSave = () => {
    updateBatch(batch.id, {
      title: title.trim() || batch.title,
      category,
      quantityRemaining: qty,
      storageNotes: notes,
    });
    navigation.goBack();
  };

  const handleDelete = () => {
    Alert.alert(
      'Xóa mẻ đã ghim',
      'Bạn có chắc muốn gỡ mẻ thực phẩm này khỏi bản đồ?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa mẻ',
          style: 'destructive',
          onPress: () => {
            deleteBatch(batch.id);
            navigation.popToTop();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Chỉnh sửa mẻ đã ghim" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content}>
        <AppCard style={styles.statusCard}>
          <View style={styles.statusTop}>
            <StatusBadge label="ĐANG HOẠT ĐỘNG TRÊN BẢN ĐỒ" tone="primary" />
            <Text style={styles.code}>#VN-8842</Text>
          </View>
          <Text style={styles.statusStats}>
            {batch.contactCount} người liên hệ • {batch.reservedCount} người đã nhận giữ chỗ
          </Text>
          <Text style={styles.statusSub}>
            Ghim lúc 08:30 sáng nay • Hết hạn lấy: {batch.pickupEndTime} hôm nay
          </Text>
        </AppCard>

        <Text style={styles.label}>Tên mẻ thực phẩm</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />

        <Text style={styles.label}>Nhóm danh mục thực phẩm</Text>
        <View style={styles.catRow}>
          {(
            [
              { key: 'produce', label: '🥬 Rau củ quả' },
              { key: 'dry_goods', label: '🥖 Bánh mì & đồ khô' },
              { key: 'cooked_meal', label: '🍲 Suất ăn nóng' },
            ] as const
          ).map((c) => (
            <Pressable
              key={c.key}
              onPress={() => setCategory(c.key)}
              style={[styles.catChip, category === c.key && styles.catChipActive]}
            >
              <Text
                style={[styles.catText, category === c.key && styles.catTextActive]}
              >
                {c.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Khối lượng / Số lượng còn lại</Text>
        <View style={styles.qtyRow}>
          <Pressable
            onPress={() => setQty((q) => Math.max(0, q - 1))}
            style={styles.qtyBtn}
          >
            <Minus size={16} color={colors.textPrimary} />
          </Pressable>
          <Text style={styles.qtyVal}>
            {qty} {formatUnitLabel(batch.unit)}
          </Text>
          <Pressable
            onPress={() => setQty((q) => q + 1)}
            style={styles.qtyBtn}
          >
            <Plus size={16} color={colors.textPrimary} />
          </Pressable>
        </View>

        <Text style={styles.label}>Địa điểm phát</Text>
        <AppCard style={styles.addrCard}>
          <Text style={styles.addrTitle}>{batch.address}</Text>
          <Text style={styles.addrSub}>
            Khung giờ: {batch.pickupStartTime} - {batch.pickupEndTime}
          </Text>
        </AppCard>

        <Text style={styles.label}>Ghi chú & Chỉ dẫn nhận hàng</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          multiline
          style={[styles.input, { minHeight: 80, textAlignVertical: 'top' }]}
        />

        <View style={styles.actions}>
          <AppButton title="Lưu thay đổi" onPress={handleSave} />
          <AppButton
            title="Xem tiến độ & Lịch sử bàn giao"
            variant="outline"
            onPress={() => navigation.navigate('BatchProgress', { batchId: batch.id })}
          />
          <AppButton
            title="Xóa mẻ khỏi bản đồ"
            variant="danger"
            leftIcon={<Trash2 size={16} color="#FFFFFF" />}
            onPress={handleDelete}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.lg },
  empty: { ...typography.body, color: colors.textSecondary },
  content: { padding: spacing.lg, paddingBottom: spacing['3xl'] },
  statusCard: { gap: 4, backgroundColor: colors.primaryLight },
  statusTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  code: { fontSize: 12, fontWeight: '700', color: colors.primaryDark },
  statusStats: { fontSize: 13, fontWeight: '700', color: colors.textPrimary, marginTop: 4 },
  statusSub: { fontSize: 11.5, color: colors.textSecondary },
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
  catRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  catChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  catChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  catText: { fontSize: 12, fontWeight: '600', color: colors.textSecondary },
  catTextActive: { color: '#FFFFFF' },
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
  qtyVal: { fontSize: 16, fontWeight: '700', color: colors.textPrimary },
  addrCard: { gap: 2 },
  addrTitle: { fontSize: 13.5, fontWeight: '700', color: colors.textPrimary },
  addrSub: { fontSize: 12, color: colors.textSecondary },
  actions: { gap: spacing.sm, marginTop: spacing.xl },
});
