import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Leaf, MapPin, Minus, Plus, UserCheck } from 'lucide-react-native';
import { AppButton, AppCard, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, radius, spacing, typography } from '../../../theme';
import { RootStackParamList } from '../../../app/navigation/types';
import {
  STITCH_IMAGES,
  formatDistance,
  formatUnitLabel,
  useMapRescueStore,
} from '../store/mapRescueStore';

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type RouteP = RouteProp<RootStackParamList, 'ReservePickup'>;

const PICKUP_SLOTS = [
  { id: '11:15 - 11:45', note: 'Gần nhất • Khuyên dùng' },
  { id: '11:45 - 12:15', note: 'Còn 14 chỗ trống' },
  { id: '12:15 - 12:45', note: 'Còn 9 chỗ trống' },
  { id: '12:45 - 13:15', note: 'Chốt mẻ trưa' },
];

export function ReservePickupScreen() {
  const navigation = useNavigation<NavProp>();
  const { params } = useRoute<RouteP>();
  const batch = useMapRescueStore((s) =>
    s.batches.find((b) => b.id === params.batchId)
  );
  const reserveBatch = useMapRescueStore((s) => s.reserveBatch);

  const [quantity, setQuantity] = useState(1);
  const [selectedSlot, setSelectedSlot] = useState(PICKUP_SLOTS[0].id);
  const [bringOwnBag, setBringOwnBag] = useState(true);

  if (!batch) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <AppHeader title="Giữ chỗ nhận thực phẩm" onBack={() => navigation.goBack()} />
        <View style={styles.center}>
          <Text>Không tìm thấy thông tin mẻ thực phẩm.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const maxQty = Math.min(2, Math.max(1, batch.quantityRemaining));

  const handleConfirm = () => {
    const reservation = reserveBatch({
      batchId: batch.id,
      quantity,
      pickupSlot: selectedSlot,
      receiverName: 'Nguyễn Văn An',
      receiverPhone: '090 ••• •892',
      bringOwnBag,
    });
    navigation.replace('DigitalTicket', { reservationId: reservation.id });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Giữ chỗ nhận thực phẩm" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.badges}>
          <StatusBadge label="ĐIỂM CỨU TRỢ CỘNG ĐỒNG" tone="primary" />
          <StatusBadge label="Miễn phí 100%" tone="info" />
          <StatusBadge
            label={`Còn ${batch.quantityRemaining} ${formatUnitLabel(batch.unit)}`}
            tone="urgent"
          />
        </View>

        <View style={styles.summaryTopRow}>
          <Image
            source={{ uri: batch.images[0] || STITCH_IMAGES[batch.category] }}
            style={styles.summaryThumb}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{batch.title}</Text>
            <View style={styles.addrRow}>
              <MapPin size={14} color={colors.textSecondary} />
              <Text style={styles.addrText}>
                {batch.address} • {formatDistance(batch.distanceMeters)} (~{batch.walkMinutes} phút đi bộ)
              </Text>
            </View>
          </View>
        </View>

        <AppCard style={styles.ecoBanner}>
          <Leaf size={18} color={colors.primary} />
          <Text style={styles.ecoText}>
            Cùng nhau cứu hơn 19kg thực phẩm tươi • <Text style={styles.ecoBold}>-42kg CO₂</Text>
          </Text>
        </AppCard>

        <Text style={styles.sectionTitle}>Chọn số lượng nhận</Text>
        <AppCard style={styles.qtyCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.qtyMain}>
              {quantity} {formatUnitLabel(batch.unit)}
            </Text>
            <Text style={styles.qtySub}>
              Tối đa 2 {formatUnitLabel(batch.unit)}/lần để chia sẻ công bằng cho mọi người.
            </Text>
          </View>
          <View style={styles.qtyControls}>
            <Pressable
              onPress={() => setQuantity((q) => Math.max(1, q - 1))}
              style={styles.qtyBtn}
            >
              <Minus size={16} color={colors.textPrimary} />
            </Pressable>
            <Text style={styles.qtyVal}>{quantity}</Text>
            <Pressable
              onPress={() => setQuantity((q) => Math.min(maxQty, q + 1))}
              style={styles.qtyBtn}
            >
              <Plus size={16} color={colors.textPrimary} />
            </Pressable>
          </View>
        </AppCard>

        <Text style={styles.sectionTitle}>Khung giờ đến nhận hôm nay</Text>
        <View style={styles.slotGrid}>
          {PICKUP_SLOTS.map((slot) => {
            const active = selectedSlot === slot.id;
            return (
              <Pressable
                key={slot.id}
                onPress={() => setSelectedSlot(slot.id)}
                style={[styles.slotCard, active && styles.slotCardActive]}
              >
                <Text style={[styles.slotTime, active && styles.slotTimeActive]}>
                  {slot.id}
                </Text>
                <Text style={styles.slotNote}>{slot.note}</Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Người nhận & Thông báo SMS</Text>
        <AppCard style={styles.receiverCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>NV</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.receiverName}>Nguyễn Văn An • Cá nhân</Text>
            <Text style={styles.receiverPhone}>
              090 ••• •892 (Nhận mã QR qua Zalo/SMS)
            </Text>
          </View>
          <UserCheck size={18} color={colors.primary} />
        </AppCard>

        <AppCard style={styles.commitCard}>
          <View style={styles.commitRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.commitTitle}>Cam kết chung tay vì cộng đồng</Text>
              <Text style={styles.commitSub}>
                Tôi sẽ tự mang theo túi/hộp đựng cá nhân để giảm rác thải nhựa.
              </Text>
            </View>
            <Switch
              value={bringOwnBag}
              onValueChange={setBringOwnBag}
              trackColor={{ true: colors.primarySoft, false: colors.border }}
              thumbColor={bringOwnBag ? colors.primary : '#FFFFFF'}
            />
          </View>
        </AppCard>

        <View style={{ marginTop: spacing.xl }}>
          <AppButton
            title="Xác nhận giữ chỗ & Nhận mã QR"
            onPress={handleConfirm}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: spacing.lg, paddingBottom: spacing['3xl'] },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  summaryTopRow: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  summaryThumb: { width: 68, height: 68, borderRadius: radius.md },
  title: { ...typography.h3, color: colors.textPrimary },
  addrRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  addrText: { fontSize: 12.5, color: colors.textSecondary, flex: 1 },
  ecoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primaryLight,
    marginTop: spacing.md,
  },
  ecoText: { fontSize: 12.5, color: colors.primaryDark, flex: 1 },
  ecoBold: { fontWeight: '700' },
  sectionTitle: {
    ...typography.h3,
    fontSize: 15,
    color: colors.textPrimary,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  qtyCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  qtyMain: { fontSize: 16, fontWeight: '700', color: colors.textPrimary },
  qtySub: { fontSize: 11.5, color: colors.textSecondary, marginTop: 2 },
  qtyControls: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyVal: { fontSize: 16, fontWeight: '700', minWidth: 20, textAlign: 'center' },
  slotGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  slotCard: {
    width: '48%',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  slotCardActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  slotTime: { fontSize: 13.5, fontWeight: '700', color: colors.textPrimary },
  slotTimeActive: { color: colors.primaryDark },
  slotNote: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  receiverCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
  receiverName: { fontSize: 13.5, fontWeight: '700', color: colors.textPrimary },
  receiverPhone: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  commitCard: { marginTop: spacing.md },
  commitRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  commitTitle: { fontSize: 13.5, fontWeight: '700', color: colors.textPrimary },
  commitSub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
