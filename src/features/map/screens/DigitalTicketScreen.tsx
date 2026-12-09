import React, { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import QRCode from 'react-native-qrcode-svg';
import { Clock, MapPin, Navigation, QrCode } from 'lucide-react-native';
import { AppButton, AppCard, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, radius, spacing, typography } from '../../../theme';
import { RootStackParamList } from '../../../app/navigation/types';
import { STITCH_IMAGES, formatDistance, useMapRescueStore } from '../store/mapRescueStore';

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type RouteP = RouteProp<RootStackParamList, 'DigitalTicket'>;

export function DigitalTicketScreen() {
  const navigation = useNavigation<NavProp>();
  const { params } = useRoute<RouteP>();
  const reservation = useMapRescueStore((s) =>
    s.reservations.find((r) => r.id === params.reservationId)
  );
  const batch = useMapRescueStore((s) =>
    s.batches.find((b) => b.id === reservation?.batchId)
  );

  const [secondsLeft, setSecondsLeft] = useState(38 * 60 + 25);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  if (!reservation || !batch) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <AppHeader title="Vé giữ chỗ" onBack={() => navigation.goBack()} />
        <View style={styles.center}>
          <Text>Không tìm thấy vé giữ chỗ.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Vé giữ chỗ • Mã QR" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.ticketHeaderBanner}>
          <View>
            <Text style={styles.ticketOverline}>MÃ VÉ {reservation.ticketCode} • Hôm nay</Text>
            <Text style={styles.ticketStatusBig}>
              {reservation.status === 'handed_over'
                ? 'ĐÃ BÀN GIAO'
                : 'ĐANG CÓ HIỆU LỰC • Sẵn sàng nhận'}
            </Text>
          </View>
        </View>

        <AppCard style={styles.timerCard}>
          <View style={styles.timerTop}>
            <Clock size={16} color={colors.urgent} />
            <Text style={styles.timerLabel}>THỜI GIAN GIỮ CHỖ CÒN LẠI</Text>
          </View>
          <Text style={styles.timerValue}>00:{mm}:{ss}</Text>
          <Text style={styles.timerHint}>
            Vui lòng có mặt trong khung giờ {reservation.pickupSlot} để hoàn tất nhận phần.
          </Text>
        </AppCard>

        <AppCard style={styles.qrCard}>
          <View style={styles.qrBox}>
            <QRCode value={reservation.qrPayload} size={172} color={colors.textPrimary} />
          </View>
          <Text style={styles.qrHint}>
            Đưa mã này cho Tình nguyện viên tại bàn tiếp nhận
          </Text>

          <Text style={styles.pinTitle}>MÃ XÁC THỰC DỰ PHÒNG</Text>
          <View style={styles.pinRow}>
            {reservation.pinCode.split('').map((digit, idx) => (
              <View key={idx} style={styles.pinDigitBox}>
                <Text style={styles.pinDigit}>{digit}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.pinSub}>
            Dùng khi camera tình nguyện viên khó quét QR
          </Text>
        </AppCard>

        <AppCard style={styles.detailCard}>
          <View style={styles.detailRow}>
            <Image
              source={{ uri: batch.images[0] || STITCH_IMAGES[batch.category] }}
              style={styles.detailThumb}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.overline}>PHẦN CỨU TRỢ</Text>
              <Text style={styles.batchTitle}>
                {reservation.quantity}x {batch.title}
              </Text>
              <Text style={styles.batchSub}>{batch.ownerName}</Text>
            </View>
          </View>
          <View style={styles.addrRow}>
            <MapPin size={14} color={colors.primary} />
            <Text style={styles.addrText}>
              {batch.address} ({formatDistance(batch.distanceMeters)})
            </Text>
          </View>
          <Text style={styles.slotText}>
            Khung giờ tiếp nhận: {reservation.pickupSlot} • Hôm nay
          </Text>
        </AppCard>

        <View style={styles.actions}>
          <AppButton
            title="Chỉ đường đến điểm phát"
            variant="outline"
            leftIcon={<Navigation size={16} color={colors.primary} />}
            onPress={() => navigation.navigate('TurnByTurn', { batchId: batch.id })}
          />
          <AppButton
            title="Quét QR bàn giao (Tình nguyện viên)"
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
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: spacing.lg, paddingBottom: spacing['3xl'], gap: spacing.md },
  ticketHeaderBanner: {
    backgroundColor: '#0D683B',
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  ticketOverline: { fontSize: 12, fontWeight: '700', color: '#A7F3D0' },
  ticketStatusBig: { fontSize: 16, fontWeight: '800', color: '#FFFFFF', marginTop: 4 },
  detailRow: { flexDirection: 'row', gap: spacing.md, alignItems: 'center', marginBottom: 4 },
  detailThumb: { width: 58, height: 58, borderRadius: radius.md },
  timerCard: { alignItems: 'center', backgroundColor: '#FFF7ED', borderColor: '#FED7AA' },
  timerTop: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  timerLabel: { ...typography.overline, color: colors.urgent },
  timerValue: { fontSize: 28, fontWeight: '800', color: colors.urgent, marginVertical: 4 },
  timerHint: { fontSize: 12, color: colors.textSecondary, textAlign: 'center' },
  qrCard: { alignItems: 'center', paddingVertical: spacing.xl },
  qrBox: {
    padding: spacing.md,
    backgroundColor: '#FFFFFF',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  qrHint: { fontSize: 12.5, color: colors.textSecondary, marginTop: spacing.md, textAlign: 'center' },
  pinTitle: {
    ...typography.overline,
    color: colors.textSecondary,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  pinRow: { flexDirection: 'row', gap: spacing.sm },
  pinDigitBox: {
    width: 44,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinDigit: { fontSize: 22, fontWeight: '800', color: colors.primaryDark },
  pinSub: { fontSize: 11, color: colors.textSecondary, marginTop: spacing.xs },
  detailCard: { gap: 4 },
  overline: { ...typography.overline, color: colors.primary },
  batchTitle: { ...typography.h3, color: colors.textPrimary },
  batchSub: { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
  addrRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  addrText: { fontSize: 12, color: colors.textSecondary, flex: 1 },
  slotText: { fontSize: 12, fontWeight: '600', color: colors.primary, marginTop: 4 },
  actions: { gap: spacing.sm, marginTop: spacing.sm },
});
