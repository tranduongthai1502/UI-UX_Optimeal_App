import React, { useMemo, useRef, useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as Clipboard from 'expo-clipboard';
import {
  Bell,
  Bookmark,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  Compass,
  Copy,
  Crosshair,
  Flame,
  Layers,
  MapPin,
  Navigation,
  Plus,
  QrCode,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  X,
} from 'lucide-react-native';
import { AppButton, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, radius, shadows, spacing, typography } from '../../../theme';
import { FoodCategory } from '../../../shared/types';
import { RootStackParamList } from '../../../app/navigation/types';
import {
  InteractiveRescueMap,
  InteractiveRescueMapRef,
} from '../components/InteractiveRescueMap';
import {
  AudienceFilter,
  RescueBatchItem,
  STITCH_IMAGES,
  SortOption,
  formatCategoryLabel,
  formatDistance,
  formatUnitLabel,
  getFilteredBatches,
  useMapRescueStore,
} from '../store/mapRescueStore';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const RADIUS_OPTIONS = [1, 2, 3, 5, 8, 15, 50];

export function FoodMapScreen() {
  const navigation = useNavigation<NavProp>();

  const batches = useMapRescueStore((s) => s.batches);
  const reservations = useMapRescueStore((s) => s.reservations);
  const filter = useMapRescueStore((s) => s.filter);
  const notifyOnNewBatch = useMapRescueStore((s) => s.notifyOnNewBatch);
  const setSearchQuery = useMapRescueStore((s) => s.setSearchQuery);
  const setRadiusKm = useMapRescueStore((s) => s.setRadiusKm);
  const toggleCategory = useMapRescueStore((s) => s.toggleCategory);
  const clearCategories = useMapRescueStore((s) => s.clearCategories);
  const setFilterPartial = useMapRescueStore((s) => s.setFilterPartial);
  const resetFilter = useMapRescueStore((s) => s.resetFilter);
  const setNotifyOnNewBatch = useMapRescueStore((s) => s.setNotifyOnNewBatch);

  const mapRef = useRef<InteractiveRescueMapRef>(null);
  const [selectedBatch, setSelectedBatch] = useState<RescueBatchItem | null>(null);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showClusterModal, setShowClusterModal] = useState(false);
  const [clusterSort, setClusterSort] = useState<SortOption>('nearest');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredBatches = useMemo(
    () => getFilteredBatches(batches, filter),
    [batches, filter]
  );

  const activeReservation = useMemo(
    () => reservations.find((r) => r.status === 'active'),
    [reservations]
  );

  const featuredBatch = filteredBatches[0] ?? null;

  const categoryCounts = useMemo(() => {
    const counts: Record<FoodCategory, number> = {
      produce: 0,
      cooked_meal: 0,
      dry_goods: 0,
      fresh_raw: 0,
    };
    batches.forEach((b) => {
      if (b.distanceMeters <= filter.radiusKm * 1000) {
        counts[b.category] += 1;
      }
    });
    return counts;
  }, [batches, filter.radiusKm]);

  const clusterBatches = useMemo(() => {
    const list = batches.slice(0, 5);
    if (clusterSort === 'nearest') {
      return [...list].sort((a, b) => a.distanceMeters - b.distanceMeters);
    }
    if (clusterSort === 'expiring') {
      return [...list].sort((a, b) => Number(b.isUrgent24h) - Number(a.isUrgent24h));
    }
    return [...list].sort((a, b) => b.quantityRemaining - a.quantityRemaining);
  }, [batches, clusterSort]);

  const handleCopyAddress = async (batch: RescueBatchItem) => {
    await Clipboard.setStringAsync(batch.address);
    setCopiedId(batch.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const radiusLabel = filter.radiusKm >= 50 ? 'Toàn TP' : `${filter.radiusKm} km`;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader
        title="Bản đồ"
        hasUnreadNotification
        onPressNotification={() => navigation.navigate('ExploreRescues')}
        onPressProfile={() => navigation.navigate('BatchProgress', { batchId: batches[0]?.id ?? 'batch-1' })}
      />

      <View style={styles.mapContainer}>
        {/* Interactive Vector Map */}
        <InteractiveRescueMap
          ref={mapRef}
          batches={filteredBatches}
          selectedBatchId={selectedBatch?.id}
          onSelectBatch={(b) => setSelectedBatch(b)}
          onSelectCluster={() => setShowClusterModal(true)}
          showClusterBadge={filteredBatches.length > 0}
          clusterCount={Math.min(5, filteredBatches.length)}
          emptyRadiusMode={filteredBatches.length === 0}
          radiusKm={filter.radiusKm}
        />

        {/* Top Search & Filter Overlay (03.01) */}
        <View style={styles.topOverlay}>
          <View style={styles.searchBar}>
            <Search size={17} color={colors.primary} />
            <TextInput
              value={filter.searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Tìm cứu trợ, thực phẩm quanh bạn..."
              placeholderTextColor={colors.textMuted}
              style={styles.searchInput}
            />
            {filter.searchQuery.length > 0 && (
              <Pressable onPress={() => setSearchQuery('')} style={styles.clearBtn}>
                <X size={14} color={colors.textSecondary} />
              </Pressable>
            )}
            <Pressable
              onPress={() => setShowFilterModal(true)}
              style={styles.radiusPill}
            >
              <Navigation size={11} color={colors.primary} />
              <Text style={styles.radiusPillText}>{radiusLabel}</Text>
              <ChevronDown size={13} color={colors.textSecondary} />
            </Pressable>
            <Pressable
              onPress={() => setShowFilterModal(true)}
              style={styles.filterIconBtn}
            >
              <SlidersHorizontal size={16} color={colors.primary} />
            </Pressable>
          </View>

          {/* Horizontal Category Chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}
          >
            <Pressable
              onPress={clearCategories}
              style={[
                styles.chip,
                filter.categories.length === 0 && styles.chipActive,
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  filter.categories.length === 0 && styles.chipTextActive,
                ]}
              >
                Tất cả
              </Text>
              <View
                style={[
                  styles.chipCount,
                  filter.categories.length === 0 && styles.chipCountActive,
                ]}
              >
                <Text
                  style={[
                    styles.chipCountText,
                    filter.categories.length === 0 && styles.chipCountTextActive,
                  ]}
                >
                  {filteredBatches.length}
                </Text>
              </View>
            </Pressable>

            {(
              [
                { key: 'produce', label: 'Rau củ', dot: '#10B981' },
                { key: 'cooked_meal', label: 'Cơm 0đ', dot: '#EF4444' },
                { key: 'dry_goods', label: 'Đồ khô', dot: '#92400E' },
              ] as const
            ).map((item) => {
              const active = filter.categories.includes(item.key);
              return (
                <Pressable
                  key={item.key}
                  onPress={() => toggleCategory(item.key)}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <View style={[styles.chipDot, { backgroundColor: item.dot }]} />
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>
                    {item.label}
                  </Text>
                  <Text style={[styles.chipCountMuted, active && { color: '#D1FAE5' }]}>
                    {categoryCounts[item.key]}
                  </Text>
                </Pressable>
              );
            })}

            <Pressable
              onPress={() => navigation.navigate('ExploreRescues')}
              style={styles.chip}
            >
              <Sparkles size={13} color={colors.accentOrange} />
              <Text style={styles.chipText}>Khám phá</Text>
            </Pressable>
          </ScrollView>

          {/* Active Ticket / Handover Quick Strip */}
          {activeReservation && (
            <View style={styles.quickTicketRow}>
              <Pressable
                onPress={() =>
                  navigation.navigate('DigitalTicket', {
                    reservationId: activeReservation.id,
                  })
                }
                style={styles.ticketPill}
              >
                <QrCode size={14} color={colors.primary} />
                <Text style={styles.ticketPillText}>
                  Vé {activeReservation.ticketCode} • PIN {activeReservation.pinCode}
                </Text>
              </Pressable>
              <Pressable
                onPress={() =>
                  navigation.navigate('HandoverScanner', { mode: 'give' })
                }
                style={styles.handoverPill}
              >
                <Text style={styles.handoverPillText}>Quét bàn giao</Text>
              </Pressable>
            </View>
          )}
        </View>

        {/* Right Map Controls */}
        <View style={styles.rightControls}>
          <Pressable
            onPress={() => setShowClusterModal(true)}
            style={styles.mapCircleBtn}
          >
            <Compass size={19} color={colors.danger} />
          </Pressable>
          <Pressable
            onPress={() => {
              setSelectedBatch(null);
              mapRef.current?.recenter();
              if (filter.radiusKm < 3) setRadiusKm(3);
            }}
            style={styles.mapCircleBtn}
          >
            <Crosshair size={19} color={colors.primary} />
          </Pressable>
        </View>

        {/* Floating + Ghim mẻ mới CTA */}
        <Pressable
          onPress={() => navigation.navigate('PinBatchStep1')}
          style={styles.fabPin}
        >
          <MapPin size={17} color="#FFFFFF" />
          <Text style={styles.fabPinText}>Ghim mẻ mới</Text>
        </Pressable>

        {/* Empty Radius Overlay (03.18) */}
        {filteredBatches.length === 0 && (
          <View style={styles.emptyOverlay}>
            <View style={styles.emptyCard}>
              <View style={styles.emptyRadiusRow}>
                {[2, 5, 10, 50].map((r) => {
                  const active = filter.radiusKm === r;
                  return (
                    <Pressable
                      key={r}
                      onPress={() => setRadiusKm(r)}
                      style={[styles.emptyRadiusChip, active && styles.emptyRadiusChipActive]}
                    >
                      <Text
                        style={[
                          styles.emptyRadiusChipText,
                          active && styles.emptyRadiusChipTextActive,
                        ]}
                      >
                        {r >= 50 ? 'Toàn TP' : `${r} km`}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
              <Text style={styles.emptyTitle}>
                Không có mẻ nào trong bán kính {radiusLabel}
              </Text>
              <Text style={styles.emptyDesc}>
                Hiện quanh khu vực của bạn chưa có mẻ cứu trợ thực phẩm nào đang mở phát. Đừng lo lắng nhé!
              </Text>
              <View style={styles.emptyActions}>
                <AppButton
                  title="Mở rộng bán kính lên 5 km"
                  onPress={() => setRadiusKm(5)}
                />
                <AppButton
                  title="Ghim mẻ chia sẻ đầu tiên (+)"
                  variant="outline"
                  onPress={() => navigation.navigate('PinBatchStep1')}
                />
              </View>
              <View style={styles.emptyNotifyRow}>
                <View style={styles.emptyNotifyLeft}>
                  <Bell size={16} color={colors.primary} />
                  <View>
                    <Text style={styles.emptyNotifyTitle}>Bật thông báo khi có mẻ mới</Text>
                    <Text style={styles.emptyNotifySub}>Nhận tin báo tức thì quanh 2-5 km</Text>
                  </View>
                </View>
                <Switch
                  value={notifyOnNewBatch}
                  onValueChange={setNotifyOnNewBatch}
                  trackColor={{ true: colors.primarySoft, false: colors.border }}
                  thumbColor={notifyOnNewBatch ? colors.primary : '#FFFFFF'}
                />
              </View>
            </View>
          </View>
        )}
      </View>

      {/* Bottom Sheet Preview (03.01) */}
      {filteredBatches.length > 0 && featuredBatch && (
        <View style={styles.bottomSheet}>
          <View style={styles.dragHandle} />
          <View style={styles.sheetHeader}>
            <View style={styles.sheetTitleRow}>
              <View style={styles.greenDot} />
              <Text style={styles.sheetTitle}>Gần bạn nhất</Text>
              <Text style={styles.sheetSub}>
                ({filteredBatches.length} điểm • {radiusLabel})
              </Text>
            </View>
            <Pressable
              onPress={() => navigation.navigate('NearbyList')}
              style={styles.seeAllBtn}
            >
              <Text style={styles.seeAllText}>Xem tất cả</Text>
              <ChevronUp size={14} color={colors.primary} />
            </Pressable>
          </View>

          <Pressable
            onPress={() => setSelectedBatch(featuredBatch)}
            style={styles.featuredCard}
          >
            <View style={styles.thumbBox}>
              {featuredBatch.images[0] ? (
                <Image
                  source={{ uri: featuredBatch.images[0] }}
                  style={styles.thumbImage}
                />
              ) : (
                <Text style={styles.thumbEmoji}>
                  {featuredBatch.category === 'produce'
                    ? '🥬'
                    : featuredBatch.category === 'cooked_meal'
                      ? '🍲'
                      : '🥖'}
                </Text>
              )}
              <View style={styles.thumbBadge}>
                <View style={styles.thumbDot} />
                <Text style={styles.thumbBadgeText}>
                  {featuredBatch.quantityRemaining}
                  {formatUnitLabel(featuredBatch.unit)}
                </Text>
              </View>
            </View>
            <View style={styles.featuredInfo}>
              <View style={styles.metaRow}>
                <View style={styles.expiryPill}>
                  <Clock size={11} color={colors.warningText} />
                  <Text style={styles.expiryText}>{featuredBatch.expiresInLabel}</Text>
                </View>
                <Text style={styles.distanceText}>
                  {formatDistance(featuredBatch.distanceMeters)}
                </Text>
              </View>
              <Text style={styles.featuredTitle} numberOfLines={1}>
                {featuredBatch.ownerName}
              </Text>
              <Text style={styles.featuredDesc} numberOfLines={1}>
                {featuredBatch.description}
              </Text>
            </View>
          </Pressable>

          <View style={styles.cardActions}>
            <Pressable
              onPress={() =>
                navigation.navigate('TurnByTurn', { batchId: featuredBatch.id })
              }
              style={styles.btnOutline}
            >
              <Navigation size={14} color={colors.primary} />
              <Text style={styles.btnOutlineText}>Chỉ đường</Text>
            </Pressable>
            <Pressable
              onPress={() =>
                navigation.navigate('ReservePickup', { batchId: featuredBatch.id })
              }
              style={styles.btnPrimary}
            >
              <Bookmark size={14} color="#FFFFFF" />
              <Text style={styles.btnPrimaryText}>Nhận phần này</Text>
            </Pressable>
          </View>
        </View>
      )}

      {/* 03.03 Marker Detail Modal Sheet */}
      <Modal
        visible={!!selectedBatch}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedBatch(null)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setSelectedBatch(null)}
          />
          {selectedBatch && (
            <View style={styles.detailSheet}>
              <View style={styles.dragHandle} />
              <View style={styles.detailTopRow}>
                <View style={styles.detailBadges}>
                  <StatusBadge label="Đang phát" tone="primary" />
                  <StatusBadge
                    label={formatCategoryLabel(selectedBatch.category)}
                    tone="info"
                  />
                  <StatusBadge label={selectedBatch.expiresInLabel} tone="urgent" />
                </View>
                <Pressable onPress={() => setSelectedBatch(null)}>
                  <X size={20} color={colors.textSecondary} />
                </Pressable>
              </View>

              <Image
                source={{
                  uri:
                    selectedBatch.images[0] ||
                    STITCH_IMAGES[selectedBatch.category],
                }}
                style={styles.detailHeroImg}
              />

              <Text style={styles.detailTitle}>{selectedBatch.title}</Text>

              <View style={styles.orgRow}>
                <Text style={styles.orgText}>{selectedBatch.organizationTag}</Text>
                <View style={styles.ratingBadge}>
                  <Star size={12} color="#F59E0B" fill="#F59E0B" />
                  <Text style={styles.ratingText}>
                    {selectedBatch.rating} ({selectedBatch.ratingCountLabel})
                  </Text>
                </View>
                <StatusBadge label="0 Đồng" tone="primary" />
              </View>

              <View style={styles.statsGrid}>
                <View style={styles.statBox}>
                  <Text style={styles.statLabel}>Số lượng</Text>
                  <Text style={styles.statValue}>
                    {selectedBatch.quantityRemaining}/{selectedBatch.quantityTotal}{' '}
                    {formatUnitLabel(selectedBatch.unit)}
                  </Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statLabel}>Hạn dùng</Text>
                  <Text style={styles.statValue}>{selectedBatch.pickupEndTime} Hôm nay</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statLabel}>Khoảng cách</Text>
                  <Text style={styles.statValue}>
                    {formatDistance(selectedBatch.distanceMeters)} ({selectedBatch.walkMinutes}p)
                  </Text>
                </View>
              </View>

              <View style={styles.addressBox}>
                <View style={styles.addressHeader}>
                  <Text style={styles.addressLabel}>Địa chỉ phát</Text>
                  <Pressable
                    onPress={() => handleCopyAddress(selectedBatch)}
                    style={styles.copyBtn}
                  >
                    <Copy size={12} color={colors.primary} />
                    <Text style={styles.copyText}>
                      {copiedId === selectedBatch.id ? 'Đã sao chép' : 'Sao chép'}
                    </Text>
                  </Pressable>
                </View>
                <Text style={styles.addressValue}>{selectedBatch.address}</Text>
                <Text style={styles.hoursValue}>
                  Khung giờ: {selectedBatch.pickupStartTime} - {selectedBatch.pickupEndTime}
                </Text>
              </View>

              {selectedBatch.storageNotes ? (
                <View style={styles.noteBox}>
                  <Text style={styles.noteText}>{selectedBatch.storageNotes}</Text>
                </View>
              ) : null}

              <View style={styles.detailOwnerActions}>
                <Pressable
                  onPress={() => {
                    const id = selectedBatch.id;
                    setSelectedBatch(null);
                    navigation.navigate('ManageBatch', { batchId: id });
                  }}
                  style={styles.linkBtn}
                >
                  <Text style={styles.linkBtnText}>Chỉnh sửa mẻ (03.08)</Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    const id = selectedBatch.id;
                    setSelectedBatch(null);
                    navigation.navigate('BatchProgress', { batchId: id });
                  }}
                  style={styles.linkBtn}
                >
                  <Text style={styles.linkBtnText}>Tiến độ bàn giao (03.16)</Text>
                </Pressable>
              </View>

              <View style={styles.cardActions}>
                <Pressable
                  onPress={() => {
                    const id = selectedBatch.id;
                    setSelectedBatch(null);
                    navigation.navigate('TurnByTurn', { batchId: id });
                  }}
                  style={styles.btnOutline}
                >
                  <Navigation size={15} color={colors.primary} />
                  <Text style={styles.btnOutlineText}>Chỉ đường</Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    const id = selectedBatch.id;
                    setSelectedBatch(null);
                    navigation.navigate('ReservePickup', { batchId: id });
                  }}
                  style={styles.btnPrimary}
                >
                  <Text style={styles.btnPrimaryText}>Giữ chỗ ngay (Miễn phí)</Text>
                </Pressable>
              </View>
            </View>
          )}
        </View>
      </Modal>

      {/* 03.17 Advanced Filter Modal */}
      <Modal
        visible={showFilterModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowFilterModal(false)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setShowFilterModal(false)}
          />
          <View style={styles.filterSheet}>
            <View style={styles.dragHandle} />
            <View style={styles.filterHeader}>
              <Text style={styles.filterTitle}>Bộ lọc nâng cao</Text>
              <Pressable onPress={resetFilter}>
                <Text style={styles.resetText}>Đặt lại</Text>
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.sectionLabel}>
                Danh mục thực phẩm ({filter.categories.length > 0 ? `Đã chọn ${filter.categories.length}` : 'Tất cả'})
              </Text>
              <View style={styles.filterChipsWrap}>
                {(
                  [
                    { key: 'produce', label: 'Rau củ quả sạch' },
                    { key: 'cooked_meal', label: 'Suất ăn nóng / Cơm 0đ' },
                    { key: 'dry_goods', label: 'Bánh mì & Đồ khô' },
                    { key: 'fresh_raw', label: 'Thực phẩm tươi sống' },
                  ] as const
                ).map((c) => {
                  const selected = filter.categories.includes(c.key);
                  return (
                    <Pressable
                      key={c.key}
                      onPress={() => toggleCategory(c.key)}
                      style={[styles.filterPill, selected && styles.filterPillActive]}
                    >
                      <Text
                        style={[
                          styles.filterPillText,
                          selected && styles.filterPillTextActive,
                        ]}
                      >
                        {c.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <Text style={styles.sectionLabel}>
                Bán kính tìm kiếm: {radiusLabel}
              </Text>
              <View style={styles.filterChipsWrap}>
                {RADIUS_OPTIONS.map((r) => {
                  const selected = filter.radiusKm === r;
                  return (
                    <Pressable
                      key={r}
                      onPress={() => setRadiusKm(r)}
                      style={[styles.filterPill, selected && styles.filterPillActive]}
                    >
                      <Text
                        style={[
                          styles.filterPillText,
                          selected && styles.filterPillTextActive,
                        ]}
                      >
                        {r >= 50 ? 'Toàn thành phố' : `${r} km`}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <Text style={styles.sectionLabel}>Tiêu chí ưu tiên & Tình trạng</Text>
              <View style={styles.switchRow}>
                <View style={styles.switchLabelWrap}>
                  <Flame size={16} color={colors.urgent} />
                  <View>
                    <Text style={styles.switchTitle}>Chỉ hiện mẻ khẩn cấp (&lt;24h)</Text>
                    <Text style={styles.switchSub}>Cần được cứu gấp trước khi hết hạn</Text>
                  </View>
                </View>
                <Switch
                  value={filter.onlyUrgent24h}
                  onValueChange={(v) => setFilterPartial({ onlyUrgent24h: v })}
                  trackColor={{ true: colors.primarySoft, false: colors.border }}
                  thumbColor={filter.onlyUrgent24h ? colors.primary : '#FFFFFF'}
                />
              </View>

              <View style={styles.switchRow}>
                <View style={styles.switchLabelWrap}>
                  <Layers size={16} color={colors.primary} />
                  <View>
                    <Text style={styles.switchTitle}>Chỉ mẻ còn hàng</Text>
                    <Text style={styles.switchSub}>Ẩn các điểm đã hoàn tất phân phát</Text>
                  </View>
                </View>
                <Switch
                  value={filter.onlyInStock}
                  onValueChange={(v) => setFilterPartial({ onlyInStock: v })}
                  trackColor={{ true: colors.primarySoft, false: colors.border }}
                  thumbColor={filter.onlyInStock ? colors.primary : '#FFFFFF'}
                />
              </View>

              <Text style={styles.sectionLabel}>Đối tượng tiếp nhận phù hợp</Text>
              <View style={styles.filterChipsWrap}>
                {(
                  [
                    { key: 'all', label: 'Tất cả mọi người' },
                    { key: 'students_workers', label: 'Người khó khăn / Sinh viên' },
                    { key: 'shelter', label: 'Mái ấm / Bếp thiện nguyện' },
                  ] as { key: AudienceFilter; label: string }[]
                ).map((a) => {
                  const selected = filter.audience === a.key;
                  return (
                    <Pressable
                      key={a.key}
                      onPress={() => setFilterPartial({ audience: a.key })}
                      style={[styles.filterPill, selected && styles.filterPillActive]}
                    >
                      <Text
                        style={[
                          styles.filterPillText,
                          selected && styles.filterPillTextActive,
                        ]}
                      >
                        {a.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </ScrollView>

            <View style={{ marginTop: spacing.md }}>
              <AppButton
                title={`Áp dụng (${filteredBatches.length} điểm phù hợp)`}
                onPress={() => setShowFilterModal(false)}
              />
            </View>
          </View>
        </View>
      </Modal>

      {/* 03.19 Cluster Detail Modal Sheet */}
      <Modal
        visible={showClusterModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowClusterModal(false)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setShowClusterModal(false)}
          />
          <View style={styles.filterSheet}>
            <View style={styles.dragHandle} />
            <View style={styles.filterHeader}>
              <View>
                <Text style={styles.clusterOverline}>CỤM THỰC PHẨM LÂN CẬN</Text>
                <Text style={styles.filterTitle}>Cụm điểm cứu trợ: Quận 3</Text>
                <Text style={styles.switchSub}>
                  Trong phạm vi 800m quanh điểm ghim • {clusterBatches.length} mẻ sẵn sàng
                </Text>
              </View>
              <Pressable onPress={() => setShowClusterModal(false)}>
                <X size={20} color={colors.textSecondary} />
              </Pressable>
            </View>

            <View style={styles.clusterSortRow}>
              {(
                [
                  { key: 'nearest', label: 'Gần nhất' },
                  { key: 'expiring', label: 'Sắp hết hạn' },
                  { key: 'most_qty', label: 'Số lượng nhiều nhất' },
                ] as { key: SortOption; label: string }[]
              ).map((s) => (
                <Pressable
                  key={s.key}
                  onPress={() => setClusterSort(s.key)}
                  style={[
                    styles.clusterSortChip,
                    clusterSort === s.key && styles.clusterSortChipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.clusterSortText,
                      clusterSort === s.key && styles.clusterSortTextActive,
                    ]}
                  >
                    {s.label}
                  </Text>
                </Pressable>
              ))}
            </View>

            <ScrollView style={{ maxHeight: 340 }} showsVerticalScrollIndicator={false}>
              {clusterBatches.map((b) => (
                <View key={b.id} style={styles.clusterItemCard}>
                  <View style={styles.clusterItemRow}>
                    <Image
                      source={{
                        uri: b.images[0] || STITCH_IMAGES[b.category],
                      }}
                      style={styles.clusterThumb}
                    />
                    <View style={{ flex: 1 }}>
                      <View style={styles.clusterItemTop}>
                        <StatusBadge
                          label={formatCategoryLabel(b.category)}
                          tone="primary"
                        />
                        <Text style={styles.expiryText}>{b.expiresInLabel}</Text>
                      </View>
                      <Text style={styles.clusterItemTitle}>{b.ownerName}</Text>
                      <Text style={styles.clusterItemSub} numberOfLines={2}>
                        {b.quantityRemaining} {formatUnitLabel(b.unit)} •{' '}
                        {formatDistance(b.distanceMeters)} • {b.address}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.clusterItemBtns}>
                    <Pressable
                      onPress={() => {
                        setShowClusterModal(false);
                        mapRef.current?.focusPoint(b.mapX, b.mapY);
                        setSelectedBatch(b);
                      }}
                      style={styles.clusterBtnGhost}
                    >
                      <Text style={styles.clusterBtnGhostText}>Xem vị trí</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => {
                        setShowClusterModal(false);
                        navigation.navigate('ReservePickup', { batchId: b.id });
                      }}
                      style={styles.clusterBtnFill}
                    >
                      <Text style={styles.clusterBtnFillText}>Giữ chỗ</Text>
                    </Pressable>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  mapContainer: { flex: 1, position: 'relative' },
  topOverlay: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    right: spacing.md,
    zIndex: 30,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.xs,
    ...shadows.floating,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: colors.textPrimary,
    paddingVertical: 2,
  },
  clearBtn: { padding: 4 },
  radiusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderRadius: radius.full,
  },
  radiusPillText: { fontSize: 12, fontWeight: '700', color: colors.textPrimary },
  filterIconBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingTop: spacing.sm,
    paddingBottom: 2,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: { fontSize: 12, fontWeight: '600', color: colors.textPrimary },
  chipTextActive: { color: '#FFFFFF' },
  chipDot: { width: 8, height: 8, borderRadius: 4 },
  chipCount: {
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: radius.full,
  },
  chipCountActive: { backgroundColor: 'rgba(255,255,255,0.22)' },
  chipCountText: { fontSize: 11, fontWeight: '700', color: colors.textPrimary },
  chipCountTextActive: { color: '#FFFFFF' },
  chipCountMuted: { fontSize: 11, color: colors.textMuted },
  quickTicketRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  ticketPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    borderColor: colors.primary,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    ...shadows.card,
  },
  ticketPillText: { fontSize: 11, fontWeight: '700', color: colors.primary },
  handoverPill: {
    backgroundColor: colors.textPrimary,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    ...shadows.card,
  },
  handoverPillText: { fontSize: 11, fontWeight: '700', color: '#FFFFFF' },
  rightControls: {
    position: 'absolute',
    right: spacing.md,
    top: '44%',
    gap: spacing.sm,
    zIndex: 25,
  },
  mapCircleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.floating,
  },
  fabPin: {
    position: 'absolute',
    right: spacing.md,
    bottom: spacing.lg,
    zIndex: 25,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: 11,
    borderRadius: radius.full,
    ...shadows.floating,
  },
  fabPinText: { fontSize: 13, fontWeight: '700', color: '#FFFFFF' },
  emptyOverlay: {
    position: 'absolute',
    bottom: spacing.md,
    left: spacing.md,
    right: spacing.md,
    zIndex: 35,
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.floating,
  },
  emptyRadiusRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  emptyRadiusChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceMuted,
  },
  emptyRadiusChipActive: { backgroundColor: colors.primary },
  emptyRadiusChipText: { fontSize: 11, fontWeight: '700', color: colors.textSecondary },
  emptyRadiusChipTextActive: { color: '#FFFFFF' },
  emptyTitle: { ...typography.h3, color: colors.textPrimary },
  emptyDesc: { ...typography.body, color: colors.textSecondary, marginTop: 4 },
  emptyActions: { gap: spacing.sm, marginTop: spacing.md },
  emptyNotifyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  emptyNotifyLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flex: 1 },
  emptyNotifyTitle: { fontSize: 13, fontWeight: '700', color: colors.textPrimary },
  emptyNotifySub: { fontSize: 11, color: colors.textSecondary },
  bottomSheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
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
    marginBottom: spacing.sm,
  },
  sheetTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  greenDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.primary },
  sheetTitle: { ...typography.h3, fontSize: 15, color: colors.textPrimary },
  sheetSub: { fontSize: 12, color: colors.textSecondary },
  seeAllBtn: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  seeAllText: { fontSize: 12, fontWeight: '700', color: colors.primary },
  featuredCard: {
    flexDirection: 'row',
    gap: spacing.md,
    backgroundColor: '#F8FAFC',
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  thumbBox: {
    width: 72,
    height: 72,
    borderRadius: radius.md,
    backgroundColor: '#D1FAE5',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  thumbEmoji: { fontSize: 26 },
  thumbBadge: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.68)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  thumbDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#34D399' },
  thumbBadgeText: { fontSize: 10, fontWeight: '700', color: '#FFFFFF' },
  featuredInfo: { flex: 1, justifyContent: 'center' },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: 4 },
  expiryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.warningBg,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  expiryText: { fontSize: 10, fontWeight: '700', color: colors.warningText },
  distanceText: { fontSize: 11, fontWeight: '600', color: colors.textSecondary },
  featuredTitle: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
  featuredDesc: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  cardActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  btnOutline: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  btnOutlineText: { fontSize: 13, fontWeight: '700', color: colors.textPrimary },
  btnPrimary: {
    flex: 1.4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
  },
  btnPrimaryText: { fontSize: 13, fontWeight: '700', color: '#FFFFFF' },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'flex-end',
  },
  detailSheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    padding: spacing.lg,
    maxHeight: '86%',
  },
  detailTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  detailBadges: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, flex: 1 },
  detailHeroImg: {
    width: '100%',
    height: 145,
    borderRadius: radius.lg,
    marginBottom: spacing.sm,
  },
  detailTitle: { ...typography.h2, color: colors.textPrimary },
  orgRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  orgText: { fontSize: 12, fontWeight: '600', color: colors.textSecondary },
  ratingBadge: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  ratingText: { fontSize: 12, fontWeight: '700', color: colors.textPrimary },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
    padding: spacing.sm,
    borderRadius: radius.md,
  },
  statLabel: { fontSize: 11, color: colors.textSecondary },
  statValue: { fontSize: 13, fontWeight: '700', color: colors.textPrimary, marginTop: 2 },
  addressBox: {
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addressLabel: { fontSize: 11, fontWeight: '700', color: colors.textSecondary },
  copyBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  copyText: { fontSize: 11, fontWeight: '700', color: colors.primary },
  addressValue: { fontSize: 13, fontWeight: '600', color: colors.textPrimary, marginTop: 4 },
  hoursValue: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  noteBox: {
    marginTop: spacing.sm,
    backgroundColor: colors.primaryLight,
    padding: spacing.sm,
    borderRadius: radius.md,
  },
  noteText: { fontSize: 12, color: colors.primaryDark },
  detailOwnerActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  linkBtn: { paddingVertical: 4 },
  linkBtnText: { fontSize: 12, fontWeight: '700', color: colors.primary },
  filterSheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    padding: spacing.lg,
    maxHeight: '85%',
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  filterTitle: { ...typography.h2, color: colors.textPrimary },
  resetText: { fontSize: 13, fontWeight: '700', color: colors.primary },
  sectionLabel: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  filterChipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  filterPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterPillActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  filterPillText: { fontSize: 12, fontWeight: '600', color: colors.textSecondary },
  filterPillTextActive: { color: colors.primary, fontWeight: '700' },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  switchLabelWrap: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flex: 1 },
  switchTitle: { fontSize: 13, fontWeight: '600', color: colors.textPrimary },
  switchSub: { fontSize: 11, color: colors.textSecondary },
  clusterOverline: { ...typography.overline, color: colors.primary },
  clusterSortRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  clusterSortChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceMuted,
  },
  clusterSortChipActive: { backgroundColor: colors.primary },
  clusterSortText: { fontSize: 12, fontWeight: '600', color: colors.textSecondary },
  clusterSortTextActive: { color: '#FFFFFF' },
  clusterItemCard: {
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
    backgroundColor: '#FAFAFA',
  },
  clusterItemRow: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  clusterThumb: {
    width: 60,
    height: 60,
    borderRadius: radius.md,
  },
  clusterItemTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  clusterItemTitle: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
  clusterItemSub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  clusterItemBtns: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm },
  clusterBtnGhost: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  clusterBtnGhostText: { fontSize: 12, fontWeight: '700', color: colors.textPrimary },
  clusterBtnFill: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: radius.sm,
    backgroundColor: colors.primary,
    alignItems: 'center',
  },
  clusterBtnFillText: { fontSize: 12, fontWeight: '700', color: '#FFFFFF' },
});
