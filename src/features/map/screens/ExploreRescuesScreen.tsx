import React, { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Clock, Map as MapIcon, Navigation, Sparkles } from 'lucide-react-native';
import { AppHeader, StatusBadge } from '../../../shared/components';
import { colors, radius, shadows, spacing, typography } from '../../../theme';
import { RootStackParamList } from '../../../app/navigation/types';
import {
  STITCH_IMAGES,
  formatDistance,
  formatUnitLabel,
  useMapRescueStore,
} from '../store/mapRescueStore';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

type ExploreFilter = 'all' | 'urgent' | 'produce' | 'free';

export function ExploreRescuesScreen() {
  const navigation = useNavigation<NavProp>();
  const batches = useMapRescueStore((s) => s.batches);
  const [tab, setTab] = useState<ExploreFilter>('all');

  const items = useMemo(() => {
    if (tab === 'urgent') return batches.filter((b) => b.isUrgent24h);
    if (tab === 'produce') return batches.filter((b) => b.category === 'produce');
    return batches;
  }, [batches, tab]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Khám phá (Explore Rescues)" onBack={() => navigation.goBack()} />

      <View style={styles.heroBanner}>
        <View style={styles.heroLeft}>
          <Text style={styles.heroLocation}>Quận 1, TP.HCM • Trong 5km</Text>
          <Text style={styles.heroTitle}>{batches.length} điểm mở</Text>
        </View>
        <View style={styles.toggleGroup}>
          <Pressable onPress={() => navigation.goBack()} style={styles.toggleBtn}>
            <MapIcon size={13} color={colors.textSecondary} />
            <Text style={styles.toggleText}>Bản đồ</Text>
          </Pressable>
          <View style={[styles.toggleBtn, styles.toggleBtnActive]}>
            <Text style={styles.toggleTextActive}>Danh sách ({items.length})</Text>
          </View>
        </View>
      </View>

      <View style={styles.chipsWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {(
            [
              { key: 'all', label: `Tất cả (${batches.length})` },
              {
                key: 'urgent',
                label: `Sắp hết hạn (${batches.filter((b) => b.isUrgent24h).length})`,
              },
              {
                key: 'produce',
                label: `Rau củ (${batches.filter((b) => b.category === 'produce').length})`,
              },
              { key: 'free', label: 'Miễn phí 100%' },
            ] as { key: ExploreFilter; label: string }[]
          ).map((c) => {
            const active = tab === c.key;
            return (
              <Pressable
                key={c.key}
                onPress={() => setTab(c.key)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {c.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {items.map((item) => {
          const imgUri = item.images[0] || STITCH_IMAGES[item.category];
          return (
            <View key={item.id} style={styles.card}>
              {/* Full-width Hero Food Image matching Stitch 03.20 */}
              <View style={styles.heroImgWrap}>
                <Image source={{ uri: imgUri }} style={styles.heroImg} />
                <View style={styles.imgTopRow}>
                  <StatusBadge
                    label={
                      item.isUrgent24h
                        ? `Gấp thiết • ${item.expiresInLabel}`
                        : item.expiresInLabel
                    }
                    tone={item.isUrgent24h ? 'urgent' : 'primary'}
                  />
                  <View style={styles.distOverlay}>
                    <Text style={styles.distOverlayText}>
                      {formatDistance(item.distanceMeters)} • Đi bộ {item.walkMinutes}p
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.cardBody}>
                <View style={styles.ownerRow}>
                  <Sparkles size={13} color="#0D683B" />
                  <Text style={styles.ownerName}>
                    {item.ownerName} • {item.district}
                  </Text>
                </View>

                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.qtyText}>
                  Số lượng còn lại:{' '}
                  <Text style={styles.qtyBold}>
                    {item.quantityRemaining} / {item.quantityTotal}{' '}
                    {formatUnitLabel(item.unit)} khả dụng
                  </Text>
                </Text>

                <View style={styles.windowBox}>
                  <Clock size={13} color={colors.textSecondary} />
                  <Text style={styles.windowText}>
                    Khung giờ nhận: {item.pickupStartTime} - {item.pickupEndTime} hôm nay.{' '}
                    {item.storageNotes}
                  </Text>
                </View>

                <View style={styles.actions}>
                  <Pressable
                    onPress={() => navigation.navigate('TurnByTurn', { batchId: item.id })}
                    style={styles.btnGhost}
                  >
                    <Navigation size={14} color={colors.textPrimary} />
                    <Text style={styles.btnGhostText}>Chỉ đường</Text>
                  </Pressable>
                  <Pressable
                    onPress={() =>
                      navigation.navigate('ReservePickup', { batchId: item.id })
                    }
                    style={styles.btnPrimary}
                  >
                    <Text style={styles.btnPrimaryText}>Giữ chỗ ngay</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  heroBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  heroLeft: { flex: 1 },
  heroLocation: { fontSize: 12, color: colors.textSecondary, fontWeight: '600' },
  heroTitle: { ...typography.h3, color: colors.textPrimary, marginTop: 2 },
  toggleGroup: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceMuted,
    padding: 3,
    borderRadius: radius.full,
  },
  toggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
  },
  toggleBtnActive: { backgroundColor: '#0D683B' },
  toggleText: { fontSize: 11.5, fontWeight: '600', color: colors.textSecondary },
  toggleTextActive: { fontSize: 11.5, fontWeight: '700', color: '#FFFFFF' },
  chipsWrap: { paddingVertical: spacing.sm },
  chipsRow: { paddingHorizontal: spacing.lg, gap: spacing.sm, alignItems: 'center' },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: '#0D683B', borderColor: '#0D683B' },
  chipText: { fontSize: 12, fontWeight: '600', color: colors.textSecondary },
  chipTextActive: { color: '#FFFFFF' },
  list: { padding: spacing.lg, gap: spacing.lg },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  heroImgWrap: { height: 156, width: '100%', position: 'relative' },
  heroImg: { width: '100%', height: '100%' },
  imgTopRow: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    right: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  distOverlay: {
    backgroundColor: 'rgba(17, 24, 39, 0.72)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  distOverlayText: { fontSize: 11, fontWeight: '700', color: '#FFFFFF' },
  cardBody: { padding: spacing.lg, gap: spacing.xs },
  ownerRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  ownerName: { fontSize: 12, fontWeight: '700', color: '#0D683B' },
  cardTitle: { ...typography.h3, color: colors.textPrimary },
  qtyText: { fontSize: 12.5, color: colors.textSecondary },
  qtyBold: { fontWeight: '700', color: colors.textPrimary },
  windowBox: {
    flexDirection: 'row',
    gap: 6,
    backgroundColor: colors.surfaceMuted,
    padding: spacing.sm,
    borderRadius: radius.sm,
    marginTop: 4,
  },
  windowText: { fontSize: 11.5, color: colors.textSecondary, flex: 1 },
  actions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  btnGhost: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  btnGhostText: { fontSize: 13, fontWeight: '700', color: colors.textPrimary },
  btnPrimary: {
    flex: 1.4,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: radius.md,
    backgroundColor: '#0D683B',
  },
  btnPrimaryText: { fontSize: 13, fontWeight: '700', color: '#FFFFFF' },
});
