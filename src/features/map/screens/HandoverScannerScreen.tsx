import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AlertTriangle, CheckCircle2, Image as ImageIcon, Keyboard, QrCode, ShieldCheck } from 'lucide-react-native';
import { AppButton, AppCard, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, radius, spacing, typography } from '../../../theme';
import { RootStackParamList } from '../../../app/navigation/types';
import { useMapRescueStore } from '../store/mapRescueStore';

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type RouteP = RouteProp<RootStackParamList, 'HandoverScanner'>;

export function HandoverScannerScreen() {
  const navigation = useNavigation<NavProp>();
  const { params } = useRoute<RouteP>();
  const [mode, setMode] = useState<'give' | 'receive'>(params?.mode ?? 'give');
  const reservations = useMapRescueStore((s) => s.reservations);
  const verifyHandoverByPin = useMapRescueStore((s) => s.verifyHandoverByPin);

  const activeRes = reservations.find((r) => r.status === 'active') ?? reservations[0];

  const handleSimulateSuccess = () => {
    if (activeRes && activeRes.status === 'active') {
      const res = verifyHandoverByPin(activeRes.pinCode);
      if (res.ok && res.reservation) {
        navigation.replace('HandoverSuccess', {
          handshakeCode: res.reservation.handshakeCode ?? '#HS-99420',
          batchId: res.reservation.batchId,
        });
        return;
      }
    }
    navigation.replace('HandoverSuccess', {
      handshakeCode: '#HS-99420',
      batchId: 'batch-1',
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Xác nhận bàn giao" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topRow}>
          <StatusBadge label="Camera AI sẵn sàng" tone="primary" />
          <View style={styles.modeTabs}>
            <Pressable
              onPress={() => setMode('give')}
              style={[styles.modeTab, mode === 'give' && styles.modeTabActive]}
            >
              <Text style={[styles.modeText, mode === 'give' && styles.modeTextActive]}>
                Bàn giao (Giao)
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setMode('receive')}
              style={[styles.modeTab, mode === 'receive' && styles.modeTabActive]}
            >
              <Text style={[styles.modeText, mode === 'receive' && styles.modeTextActive]}>
                Nhận phần
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Simulated Viewfinder Frame matching Stitch 03.12 */}
        <View style={styles.scannerBox}>
          <View style={styles.scanFrame}>
            <View style={[styles.corner, styles.cornerTL]} />
            <View style={[styles.corner, styles.cornerTR]} />
            <View style={[styles.corner, styles.cornerBL]} />
            <View style={[styles.corner, styles.cornerBR]} />
            <QrCode size={76} color="#34D399" />
            <View style={styles.scanLine} />
            <Text style={styles.scanDistance}>Giữ khoảng cách 15 - 25cm</Text>
            <Text style={styles.scanGuide}>
              Đưa mã QR trên vé nhận suất ăn của Người nhận vào khung quét
            </Text>
          </View>

          <View style={styles.simRow}>
            <Pressable onPress={handleSimulateSuccess} style={styles.simOkBtn}>
              <CheckCircle2 size={15} color="#FFFFFF" />
              <Text style={styles.simBtnText}>Quét QR hợp lệ</Text>
            </Pressable>
            <Pressable
              onPress={() => navigation.navigate('HandoverError')}
              style={styles.simErrBtn}
            >
              <AlertTriangle size={15} color="#FFFFFF" />
              <Text style={styles.simBtnText}>Mô phỏng lỗi QR</Text>
            </Pressable>
          </View>
        </View>

        <AppCard style={styles.ticketCard}>
          <View style={styles.ticketTop}>
            <Text style={styles.ticketOrg}>BẾP ĂN THIỆN TÂM</Text>
            <Text style={styles.ticketId}>{activeRes?.ticketCode ?? '#FD-89240'}</Text>
          </View>
          <Text style={styles.ticketTitle}>Suất Cơm Chay 0đ (x{activeRes?.quantity ?? 1} suất)</Text>
          <View style={styles.verifiedRow}>
            <ShieldCheck size={14} color={colors.primary} />
            <Text style={styles.verifiedText}>
              Vé nhận đã xác thực danh tính • Bàn giao minh bạch 2 chiều
            </Text>
          </View>
        </AppCard>

        <View style={styles.actions}>
          <AppButton
            title="Nhập mã PIN 4 số thủ công"
            leftIcon={<Keyboard size={16} color="#FFFFFF" />}
            onPress={() => navigation.navigate('HandoverPin')}
          />
          <AppButton
            title="Chọn ảnh QR từ thư viện"
            variant="outline"
            leftIcon={<ImageIcon size={16} color={colors.primary} />}
            onPress={handleSimulateSuccess}
          />
        </View>

        <Text style={styles.footerNote}>
          Dữ liệu mã hoá an toàn theo tiêu chuẩn Zero Waste Vietnam
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing['3xl'], gap: spacing.md },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  modeTabs: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceMuted,
    padding: 3,
    borderRadius: radius.full,
  },
  modeTab: { paddingHorizontal: spacing.md, paddingVertical: 6, borderRadius: radius.full },
  modeTabActive: { backgroundColor: colors.primary },
  modeText: { fontSize: 12, fontWeight: '600', color: colors.textSecondary },
  modeTextActive: { color: '#FFFFFF' },
  scannerBox: {
    backgroundColor: '#0F172A',
    borderRadius: radius.xl,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.md,
  },
  scanFrame: {
    width: '100%',
    minHeight: 230,
    borderRadius: radius.lg,
    backgroundColor: 'rgba(255,255,255,0.04)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.sm,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 26,
    height: 26,
    borderColor: '#34D399',
  },
  cornerTL: { top: 10, left: 10, borderTopWidth: 4, borderLeftWidth: 4, borderTopLeftRadius: 8 },
  cornerTR: { top: 10, right: 10, borderTopWidth: 4, borderRightWidth: 4, borderTopRightRadius: 8 },
  cornerBL: { bottom: 10, left: 10, borderBottomWidth: 4, borderLeftWidth: 4, borderBottomLeftRadius: 8 },
  cornerBR: { bottom: 10, right: 10, borderBottomWidth: 4, borderRightWidth: 4, borderBottomRightRadius: 8 },
  scanLine: {
    width: '72%',
    height: 2,
    backgroundColor: '#34D399',
    opacity: 0.75,
  },
  scanDistance: { fontSize: 13, fontWeight: '700', color: '#34D399' },
  scanGuide: { fontSize: 12, color: '#CBD5E1', textAlign: 'center' },
  simRow: { flexDirection: 'row', gap: spacing.sm, width: '100%' },
  simOkBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.primary,
    paddingVertical: 10,
    borderRadius: radius.md,
  },
  simErrBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.danger,
    paddingVertical: 10,
    borderRadius: radius.md,
  },
  simBtnText: { fontSize: 12, fontWeight: '700', color: '#FFFFFF' },
  ticketCard: { gap: 4 },
  ticketTop: { flexDirection: 'row', justifyContent: 'space-between' },
  ticketOrg: { ...typography.overline, color: colors.primary },
  ticketId: { fontSize: 12, fontWeight: '700', color: colors.textSecondary },
  ticketTitle: { ...typography.h3, color: colors.textPrimary },
  verifiedRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  verifiedText: { fontSize: 12, color: colors.textSecondary, flex: 1 },
  actions: { gap: spacing.sm },
  footerNote: { fontSize: 11, color: colors.textMuted, textAlign: 'center' },
});
