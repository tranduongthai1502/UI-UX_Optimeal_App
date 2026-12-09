import React, { useMemo } from 'react';
import {
  Image,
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
import {
  ArrowRight,
  Clock,
  Compass,
  Map as MapIcon,
  MapPin,
  Navigation,
  Search,
  SlidersHorizontal,
} from 'lucide-react-native';
import { AppHeader } from '../../../shared/components';
import { colors, radius, shadows, spacing } from '../../../theme';
import { RootStackParamList } from '../../../app/navigation/types';
import { InteractiveRescueMap } from '../components/InteractiveRescueMap';
import {
  SortOption,
  formatCategoryLabel,
  formatDistance,
  formatUnitLabel,
  getFilteredBatches,
  useMapRescueStore,
} from '../store/mapRescueStore';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export function NearbyListScreen() {
  const navigation = useNavigation<NavProp>();
  const batches = useMapRescueStore((s) => s.batches);
  const filter = useMapRescueStore((s) => s.filter);
  const setSearchQuery = useMapRescueStore((s) => s.setSearchQuery);
  const setFilterPartial = useMapRescueStore((s) => s.setFilterPartial);
  const toggleCategory = useMapRescueStore((s) => s.toggleCategory);
  const clearCategories = useMapRescueStore((s) => s.clearCategories);

  const filtered = useMemo(
    () => getFilteredBatches(batches, filter),
    [batches, filter]
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader
        title="Bản đồ"
        hasUnreadNotification
        onPressNotification={() => navigation.navigate('ExploreRescues')}
        onPressProfile={() =>
          navigation.navigate('BatchProgress', { batchId: batches[0]?.id ?? 'batch-1' })
        }
      />

      {/* Top Interactive Map Peek matching Stitch 03.02 */}
      <View style={styles.mapPeek}>
        <InteractiveRescueMap
          batches={filtered}
          showClusterBadge={false}
          showZoomControls={false}
          radiusKm={filter.radiusKm}
          onSelectBatch={(b) => navigation.navigate('ReservePickup', { batchId: b.id })}
        />
      </View>

      {/* Rounded White Sheet */}
      <View style={styles.sheet}>
        <View style={styles.dragHandle} />

        {/* Sheet Header */}
        <View style={styles.sheetHeader}>
          <View style={styles.titleRow}>
            <Compass size={17} color="#0D683B" />
            <Text style={styles.sheetTitle} numberOfLines={1}>
              Điểm cứu trợ & chia sẻ quanh đây
            </Text>
          </View>
          <Pressable onPress={() => navigation.goBack()} style={styles.mapBtn}>
            <MapIcon size={13} color={colors.textPrimary} />
            <Text style={styles.mapBtnText}>Xem bản đồ</Text>
          </Pressable>
        </View>

        <View style={styles.subRow}>
          <View style={styles.greenDot} />
          <Text style={styles.subText}>
            Đang hiển thị <Text style={styles.subBold}>{filtered.length} địa điểm</Text> trong bán kính{' '}
            {filter.radiusKm >= 50 ? 'Toàn TP' : `${filter.radiusKm}km`}
          </Text>
        </View>

        {/* Search & Filter Row */}
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Search size={15} color={colors.textMuted} />
            <TextInput
              value={filter.searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Tìm theo tên món, địa chỉ..."
              placeholderTextColor={colors.textMuted}
              style={styles.searchInput}
            />
          </View>
          <Pressable
            onPress={() => navigation.goBack()}
            style={styles.filterBtn}
          >
            <SlidersHorizontal size={16} color={colors.textPrimary} />
          </Pressable>
        </View>

        {/* Filter Chips — full height, no clipping */}
        <View style={styles.chipsWrap}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}
          >
            {(
              [
                { key: 'expiring', label: '⏳ Sắp hết hạn' },
                { key: 'nearest', label: '📍 Gần nhất' },
              ] as { key: SortOption; label: string }[]
            ).map((s) => {
              const active = filter.sortBy === s.key;
              return (
                <Pressable
                  key={s.key}
                  onPress={() => setFilterPartial({ sortBy: s.key })}
                  style={[
                    styles.chip,
                    active && s.key === 'expiring' && styles.chipUrgentActive,
                    active && s.key === 'nearest' && styles.chipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      active && s.key === 'expiring' && styles.chipUrgentText,
                      active && s.key === 'nearest' && styles.chipTextActive,
                    ]}
                  >
                    {s.label}
                  </Text>
                </Pressable>
              );
            })}

            <Pressable
              onPress={clearCategories}
              style={[styles.chip, filter.categories.length === 0 && styles.chipActive]}
            >
              <Text
                style={[
                  styles.chipText,
                  filter.categories.length === 0 && styles.chipTextActive,
                ]}
              >
                Tất cả
              </Text>
            </Pressable>

            {(['cooked_meal', 'produce', 'dry_goods'] as const).map((cat) => {
              const active = filter.categories.includes(cat);
              const icon =
                cat === 'cooked_meal' ? '🍲 ' : cat === 'produce' ? '🥬 ' : '🥖 ';
              return (
                <Pressable
                  key={cat}
                  onPress={() => toggleCategory(cat)}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>
                    {icon}
                    {formatCategoryLabel(cat)}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* Cards List */}
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        >
          {filtered.map((item) => {
            const isUrgent = item.category === 'cooked_meal' && item.isUrgent24h;
            const imgUri = item.images[0];

            return (
              <View
                key={item.id}
                style={[styles.card, isUrgent && styles.cardUrgent]}
              >
                {/* Card Top Badges */}
                <View style={styles.cardBadgeRow}>
                  <View
                    style={[
                      styles.leftBadge,
                      isUrgent
                        ? { backgroundColor: '#FEE2E2' }
                        : item.category === 'produce'
                          ? { backgroundColor: '#DCFCE7' }
                          : { backgroundColor: '#FEF3C7' },
                    ]}
                  >
                    <Text
                      style={[
                        styles.leftBadgeText,
                        isUrgent
                          ? { color: '#DC2626' }
                          : item.category === 'produce'
                            ? { color: '#15803D' }
                            : { color: '#92400E' },
                      ]}
                    >
                      {isUrgent
                        ? `⏰ ${item.expiresInLabel}`
                        : item.category === 'produce'
                          ? '🌱 Rau củ quả hữu cơ'
                          : '🥖 Bánh mì & Đồ khô'}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.rightBadge,
                      isUrgent && { backgroundColor: '#FFE4E6' },
                    ]}
                  >
                    <Text
                      style={[
                        styles.rightBadgeText,
                        isUrgent && { color: '#BE123C' },
                      ]}
                    >
                      {isUrgent
                        ? `Còn ${item.quantityRemaining}/${item.quantityTotal} ${formatUnitLabel(item.unit)}`
                        : `Kho: ${item.quantityRemaining} ${formatUnitLabel(item.unit)}`}
                    </Text>
                  </View>
                </View>

                {/* Card Body: Thumbnail + Info */}
                <View style={styles.cardBody}>
                  <View style={styles.thumbWrap}>
                    {imgUri ? (
                      <Image source={{ uri: imgUri }} style={styles.thumbImg} />
                    ) : (
                      <View style={styles.thumbFallback}>
                        <Text style={{ fontSize: 28 }}>
                          {item.category === 'cooked_meal'
                            ? '🍲'
                            : item.category === 'produce'
                              ? '🥬'
                              : '🥖'}
                        </Text>
                      </View>
                    )}
                    <View style={styles.thumbTag}>
                      <Text style={styles.thumbTagText}>
                        {formatCategoryLabel(item.category)}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.cardInfo}>
                    <Text style={styles.cardTitle} numberOfLines={2}>
                      {item.title}
                    </Text>
                    <View style={styles.metaLine}>
                      <MapPin size={12} color={colors.textSecondary} />
                      <Text style={styles.metaText} numberOfLines={1}>
                        {formatDistance(item.distanceMeters)} • {item.address}
                      </Text>
                    </View>
                    <View style={styles.metaLine}>
                      <Clock size={12} color="#0D683B" />
                      <Text style={styles.metaTimeText}>
                        Đang mở cửa • {item.pickupStartTime} - {item.pickupEndTime}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Card Action Buttons */}
                <View style={styles.actions}>
                  <Pressable
                    onPress={() => navigation.navigate('TurnByTurn', { batchId: item.id })}
                    style={styles.btnGhost}
                  >
                    <Navigation size={13} color={colors.textPrimary} />
                    <Text style={styles.btnGhostText}>Chỉ đường</Text>
                  </Pressable>
                  <Pressable
                    onPress={() =>
                      navigation.navigate('ReservePickup', { batchId: item.id })
                    }
                    style={styles.btnPrimary}
                  >
                    <Text style={styles.btnPrimaryText}>
                      {item.category === 'produce' ? 'Nhận gom hàng' : 'Xem chi tiết'}
                    </Text>
                    <ArrowRight size={14} color="#FFFFFF" />
                  </Pressable>
                </View>
              </View>
            );
          })}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  mapPeek: { height: 170, width: '100%' },
  sheet: {
    flex: 1,
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -18,
    paddingTop: spacing.sm,
    ...shadows.floating,
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D1D5DB',
    alignSelf: 'center',
    marginBottom: spacing.sm,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 },
  sheetTitle: { fontSize: 15, fontWeight: '700', color: colors.textPrimary, flexShrink: 1 },
  mapBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  mapBtnText: { fontSize: 11.5, fontWeight: '700', color: colors.textPrimary },
  subRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.lg,
    marginTop: 4,
  },
  greenDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#0D683B' },
  subText: { fontSize: 12, color: colors.textSecondary },
  subBold: { fontWeight: '700', color: '#0D683B' },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.md,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 40,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: { flex: 1, fontSize: 13, color: colors.textPrimary, paddingVertical: 0 },
  filterBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipsWrap: { marginTop: spacing.sm, paddingBottom: spacing.xs },
  chipsRow: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    alignItems: 'center',
    paddingVertical: 4,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: '#0D683B', borderColor: '#0D683B' },
  chipUrgentActive: { backgroundColor: '#FEF3C7', borderColor: '#F59E0B' },
  chipText: { fontSize: 12, fontWeight: '600', color: colors.textSecondary },
  chipTextActive: { color: '#FFFFFF' },
  chipUrgentText: { color: '#B45309', fontWeight: '700' },
  list: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing['2xl'] },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
    ...shadows.card,
  },
  cardUrgent: {
    backgroundColor: '#FFFBF5',
    borderColor: '#FED7AA',
  },
  cardBadgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.xs,
  },
  leftBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  leftBadgeText: { fontSize: 10.5, fontWeight: '700' },
  rightBadge: {
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  rightBadgeText: { fontSize: 10.5, fontWeight: '700', color: colors.textSecondary },
  cardBody: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  thumbWrap: {
    width: 76,
    height: 76,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.surfaceMuted,
    position: 'relative',
  },
  thumbImg: { width: '100%', height: '100%' },
  thumbFallback: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  thumbTag: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    backgroundColor: 'rgba(0,0,0,0.68)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  thumbTagText: { fontSize: 9.5, fontWeight: '700', color: '#FFFFFF' },
  cardInfo: { flex: 1, gap: 4 },
  cardTitle: { fontSize: 14, fontWeight: '700', color: colors.textPrimary, lineHeight: 19 },
  metaLine: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 11.5, color: colors.textSecondary, flex: 1 },
  metaTimeText: { fontSize: 11.5, color: '#0D683B', fontWeight: '600' },
  actions: { flexDirection: 'row', gap: spacing.sm, marginTop: 2 },
  btnGhost: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 9,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#FFFFFF',
  },
  btnGhostText: { fontSize: 12.5, fontWeight: '700', color: colors.textPrimary },
  btnPrimary: {
    flex: 1.35,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 9,
    borderRadius: radius.md,
    backgroundColor: '#0D683B',
  },
  btnPrimaryText: { fontSize: 12.5, fontWeight: '700', color: '#FFFFFF' },
});
