import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CheckCircle2, QrCode, Users } from 'lucide-react-native';
import { AppButton, AppCard, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, radius, spacing, typography } from '../../../theme';
import { RootStackParamList } from '../../../app/navigation/types';
import { useMapRescueStore } from '../store/mapRescueStore';

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type RouteP = RouteProp<RootStackParamList, 'BatchProgress'>;

const INCOMING_RECEIVERS = [
  { initial: 'L', name: 'Lâm Khang (1 suất)', dist: 'Cách 400m • ~4p' },
  { initial: 'V', name: 'Vũ Hà (1 suất)', dist: 'Cách 850m • ~9p' },
  { initial: 'Đ', name: 'Đặng Minh (2 suất)', dist: 'Cách 1.1km • ~12p' },
];

export function BatchProgressScreen() {
  const navigation = useNavigation<NavProp>();
  const { params } = useRoute<RouteP>();
  const batch = useMapRescueStore((s) =>
    s.batches.find((b) => b.id === params.batchId)
  );
  const logs = useMapRescueStore((s) => s.handoverLogs);

  const total = batch?.quantityTotal ?? 50;
  const delivered = batch?.deliveredCount ?? 32;
  const pct = Math.min(100, Math.round((delivered / Math.max(1, total)) * 100));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader
        title="Tiến độ & Lịch sử bàn giao"
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <AppCard style={styles.heroCard}>
          <View style={styles.heroTop}>
            <StatusBadge label="TRỰC TIẾP • Đang phát" tone="primary" />
            <Text style={styles.updatedText}>1 phút trước</Text>
          </View>
          <Text style={styles.title}>
            Tiến độ mẻ #VN-8842 • {batch?.title ?? 'Rau Củ Tươi Hỗn Hợp'}
          </Text>
          <Text style={styles.sub}>
            Tổng cộng {total} {batch?.unit === 'kg' ? 'kg' : 'suất'} • Quy chuẩn tương đương 50 suất cứu trợ
          </Text>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${pct}%` }]} />
          </View>
          <View style={styles.progressLabels}>
            <Text style={styles.progressPct}>Đã bàn giao: {delivered} ({pct}%)</Text>
            <Text style={styles.progressRem}>
              Còn lại: {batch?.quantityRemaining ?? 18}
            </Text>
          </View>

          <View style={styles.kpiRow}>
            <View style={styles.kpiBox}>
              <Text style={styles.kpiVal}>28.8 kg</Text>
              <Text style={styles.kpiLbl}>Đã trao</Text>
            </View>
            <View style={styles.kpiBox}>
              <Text style={styles.kpiVal}>{batch?.reservedCount ?? 5} suất</Text>
              <Text style={styles.kpiLbl}>Đang giữ</Text>
            </View>
            <View style={styles.kpiBox}>
              <Text style={styles.kpiVal}>{batch?.quantityRemaining ?? 13}</Text>
              <Text style={styles.kpiLbl}>Khả dụng</Text>
            </View>
          </View>
        </AppCard>

        <View style={styles.sectionHeader}>
          <View style={styles.sectionLeft}>
            <Users size={16} color={colors.primary} />
            <Text style={styles.sectionTitle}>Người nhận đang đến điểm</Text>
          </View>
          <Text style={styles.sectionCount}>5 người giữ chỗ</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.incomingRow}
        >
          {INCOMING_RECEIVERS.map((r) => (
            <AppCard key={r.name} style={styles.incomingCard}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{r.initial}</Text>
              </View>
              <Text style={styles.incomingName}>{r.name}</Text>
              <Text style={styles.incomingDist}>{r.dist}</Text>
            </AppCard>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nhật ký trao tặng theo thời gian</Text>
          <Text style={styles.autoSync}>Tự động cập nhật</Text>
        </View>

        {logs.map((log) => (
          <AppCard key={log.id} style={styles.logCard}>
            <View style={styles.logTop}>
              <View style={styles.logLeft}>
                <CheckCircle2 size={16} color={colors.primary} />
                <Text style={styles.logName}>
                  {log.receiverName}{' '}
                  {log.receiverNote ? `(${log.receiverNote})` : ''}
                </Text>
              </View>
              <Text style={styles.logTime}>{log.timeLabel}</Text>
            </View>
            <Text style={styles.logMeta}>
              {log.quantity} {log.unitLabel} • Mã {log.handshakeCode}
            </Text>
            <Text style={styles.logMethod}>{log.methodLabel}</Text>
          </AppCard>
        ))}

        <View style={{ marginTop: spacing.md }}>
          <AppButton
            title="Quét QR bàn giao tiếp"
            leftIcon={<QrCode size={16} color="#FFFFFF" />}
            onPress={() => navigation.navigate('HandoverScanner', { mode: 'give' })}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing['3xl'], gap: spacing.md },
  heroCard: { gap: spacing.xs },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  updatedText: { fontSize: 11, color: colors.textSecondary },
  title: { ...typography.h3, color: colors.textPrimary, marginTop: 4 },
  sub: { fontSize: 12, color: colors.textSecondary },
  progressTrack: {
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.surfaceMuted,
    overflow: 'hidden',
    marginTop: spacing.sm,
  },
  progressFill: { height: '100%', backgroundColor: colors.primary, borderRadius: 5 },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  progressPct: { fontSize: 12, fontWeight: '700', color: colors.primary },
  progressRem: { fontSize: 12, color: colors.textSecondary },
  kpiRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm },
  kpiBox: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.md,
    padding: spacing.sm,
    alignItems: 'center',
  },
  kpiVal: { fontSize: 15, fontWeight: '800', color: colors.textPrimary },
  kpiLbl: { fontSize: 11, color: colors.textSecondary },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  sectionLeft: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  sectionTitle: { ...typography.h3, fontSize: 15, color: colors.textPrimary },
  sectionCount: { fontSize: 12, fontWeight: '700', color: colors.primary },
  autoSync: { fontSize: 11, color: colors.textSecondary },
  incomingRow: { gap: spacing.sm },
  incomingCard: { width: 150, alignItems: 'center', gap: 4, padding: spacing.md },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 14, fontWeight: '700', color: colors.primaryDark },
  incomingName: { fontSize: 12.5, fontWeight: '700', color: colors.textPrimary },
  incomingDist: { fontSize: 11, color: colors.textSecondary },
  logCard: { gap: 3, padding: spacing.md },
  logTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  logLeft: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 },
  logName: { fontSize: 13.5, fontWeight: '700', color: colors.textPrimary },
  logTime: { fontSize: 11.5, fontWeight: '600', color: colors.textSecondary },
  logMeta: { fontSize: 12, fontWeight: '600', color: colors.primary, marginLeft: 22 },
  logMethod: { fontSize: 11.5, color: colors.textSecondary, marginLeft: 22 },
});
