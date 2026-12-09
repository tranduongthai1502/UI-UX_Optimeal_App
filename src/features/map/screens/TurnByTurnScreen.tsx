import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CornerUpRight, MapPin, QrCode, X } from 'lucide-react-native';
import { AppButton, AppCard, StatusBadge } from '../../../shared/components';
import { colors, radius, shadows, spacing, typography } from '../../../theme';
import { RootStackParamList } from '../../../app/navigation/types';
import { InteractiveRescueMap } from '../components/InteractiveRescueMap';
import { useMapRescueStore } from '../store/mapRescueStore';

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type RouteP = RouteProp<RootStackParamList, 'TurnByTurn'>;

export function TurnByTurnScreen() {
  const navigation = useNavigation<NavProp>();
  const { params } = useRoute<RouteP>();
  const batch = useMapRescueStore((s) =>
    s.batches.find((b) => b.id === params.batchId)
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Top Dark Turn-by-turn Instruction Banner (03.11) */}
      <View style={styles.navBanner}>
        <View style={styles.navMainRow}>
          <View style={styles.turnBox}>
            <CornerUpRight size={26} color="#FFFFFF" />
            <Text style={styles.turnDist}>120m</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.laneTag}>LÀN TRONG</Text>
            <Text style={styles.turnTitle}>Rẽ phải vào Nguyễn Đình Chiểu</Text>
            <Text style={styles.turnSub}>
              Tiếp tục đi thẳng qua ngã tư Cách Mạng Tháng 8
            </Text>
          </View>
          <Pressable onPress={() => navigation.goBack()} style={styles.closeBtn}>
            <X size={18} color="#FFFFFF" />
          </Pressable>
        </View>
        <View style={styles.nextStepBar}>
          <Text style={styles.nextStepText}>
            Kế tiếp: 300m • Tuyến đường an toàn cho xe máy & đồ tươi
          </Text>
        </View>
      </View>

      {/* Map View */}
      <View style={styles.mapWrap}>
        <InteractiveRescueMap
          batches={batch ? [batch] : []}
          selectedBatchId={batch?.id}
          showClusterBadge={false}
          routeMode
        />

        {/* Speed & GPS Pill */}
        <View style={styles.speedPill}>
          <StatusBadge label="GPS TỐT" tone="primary" />
          <Text style={styles.speedNum}>15 KM/H • Thông thoáng</Text>
        </View>
      </View>

      {/* Bottom Arrival Card */}
      <View style={styles.bottomCard}>
        <View style={styles.etaRow}>
          <Text style={styles.etaMain}>
            {batch?.walkMinutes ?? 5} phút <Text style={styles.etaTime}>(11:28)</Text>
          </Text>
          <Text style={styles.etaMeta}>
            {batch?.distanceMeters ?? 450} m • ~0.3kg CO₂
          </Text>
        </View>

        <AppCard style={styles.destCard}>
          <View style={styles.destTop}>
            <Text style={styles.destOverline}>ĐIỂM NHẬN THỰC PHẨM • #FD-89240</Text>
          </View>
          <Text style={styles.destTitle}>{batch?.ownerName ?? 'Bếp Ăn Thiện Tâm'}</Text>
          <View style={styles.addrRow}>
            <MapPin size={13} color={colors.textSecondary} />
            <Text style={styles.addrText}>
              {batch?.address ?? '68 Cách Mạng Tháng 8, P.6, Q.3, TP.HCM'}
            </Text>
          </View>
          <View style={styles.warnPill}>
            <Text style={styles.warnText}>
              ! Cần bảo quản thẳng đứng khi di chuyển
            </Text>
          </View>
        </AppCard>

        <View style={styles.footerBtns}>
          <AppButton
            title="Thoát chỉ đường"
            variant="secondary"
            onPress={() => navigation.goBack()}
            style={{ flex: 1 }}
          />
          <AppButton
            title="Đã đến nơi (Quét QR)"
            leftIcon={<QrCode size={16} color="#FFFFFF" />}
            onPress={() => navigation.navigate('HandoverScanner', { mode: 'receive' })}
            style={{ flex: 1.5 }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  navBanner: {
    backgroundColor: colors.primaryDark,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  navMainRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  turnBox: {
    width: 58,
    height: 58,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  turnDist: { fontSize: 12, fontWeight: '800', color: '#FFFFFF', marginTop: 2 },
  laneTag: {
    fontSize: 10,
    fontWeight: '700',
    color: '#A7F3D0',
    letterSpacing: 0.6,
  },
  turnTitle: { fontSize: 16, fontWeight: '700', color: '#FFFFFF', marginTop: 2 },
  turnSub: { fontSize: 12, color: '#D1FAE5', marginTop: 2 },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextStepBar: {
    marginTop: spacing.sm,
    paddingTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.16)',
  },
  nextStepText: { fontSize: 11.5, color: '#E2E8F0', fontWeight: '600' },
  mapWrap: { flex: 1, position: 'relative' },
  speedPill: {
    position: 'absolute',
    left: spacing.md,
    bottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    ...shadows.card,
  },
  speedNum: { fontSize: 12, fontWeight: '700', color: colors.textPrimary },
  bottomCard: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadows.floating,
  },
  etaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  etaMain: { fontSize: 20, fontWeight: '800', color: colors.primary },
  etaTime: { fontSize: 14, fontWeight: '600', color: colors.textSecondary },
  etaMeta: { fontSize: 12.5, fontWeight: '600', color: colors.textSecondary },
  destCard: { gap: 4, backgroundColor: '#F8FAFC' },
  destTop: { flexDirection: 'row', justifyContent: 'space-between' },
  destOverline: { ...typography.overline, color: colors.primary },
  destTitle: { ...typography.h3, color: colors.textPrimary },
  addrRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  addrText: { fontSize: 12, color: colors.textSecondary, flex: 1 },
  warnPill: {
    marginTop: 6,
    backgroundColor: colors.warningBg,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.sm,
    alignSelf: 'flex-start',
  },
  warnText: { fontSize: 11, fontWeight: '700', color: colors.warningText },
  footerBtns: { flexDirection: 'row', gap: spacing.sm },
});
