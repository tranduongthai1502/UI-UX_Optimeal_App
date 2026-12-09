import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AlertCircle, CheckCircle2, Keyboard, QrCode, XCircle } from 'lucide-react-native';
import { AppButton, AppCard, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, radius, spacing, typography } from '../../../theme';
import { RootStackParamList } from '../../../app/navigation/types';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const DIAGNOSTICS = [
  {
    idx: '1. Mã đã hết hạn giữ chỗ',
    badge: 'Trùng khớp',
    tone: 'danger' as const,
    detail: 'Đã quá 20 phút quy định giữ suất thực phẩm cứu trợ.',
    failed: true,
  },
  {
    idx: '2. Mã này đã được sử dụng',
    badge: 'Không vi phạm',
    tone: 'primary' as const,
    detail: 'Hệ thống chưa ghi nhận lượt check-in trước đó (Lần quét cuối: Chưa có).',
    failed: false,
  },
  {
    idx: '3. Sai người nhận hoặc sai điểm',
    badge: 'Đúng điểm',
    tone: 'primary' as const,
    detail: 'Xác nhận đúng trạm Bếp Ăn Thiện Tâm, người thụ hưởng khớp CCCD.',
    failed: false,
  },
  {
    idx: '4. Ngoài khung giờ cho phép nhận',
    badge: 'Trong ca trực',
    tone: 'primary' as const,
    detail: 'Ca phát: 11:00 - 12:30 (Đang mở cổng phát).',
    failed: false,
  },
];

export function HandoverErrorScreen() {
  const navigation = useNavigation<NavProp>();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Lỗi quét QR" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.errorHero}>
          <View style={styles.bigAlertCircle}>
            <AlertCircle size={36} color="#FFFFFF" />
          </View>
          <StatusBadge label="QUÉT THẤT BẠI • PHÁT HIỆN SỰ CỐ" tone="danger" />
          <Text style={styles.errorTitle}>Vé #FD-89240 ĐÃ HẾT HẠN</Text>
          <Text style={styles.errorSub}>
            Hạn nhận cuối lúc 11:45 (Quá thời hạn 28 phút)
          </Text>
          <Text style={styles.errorDesc}>
            Không thể xác thực mã QR! Vui lòng kiểm tra lại vé điện tử của người nhận hoặc liên hệ điều phối viên tại điểm phát thực phẩm.
          </Text>
        </View>

        <View style={styles.diagHeader}>
          <Text style={styles.diagTitle}>TRẠNG THÁI KIỂM TRA HỆ THỐNG</Text>
          <Text style={styles.diagCount}>4 tiêu chí</Text>
        </View>

        {DIAGNOSTICS.map((d) => (
          <AppCard key={d.idx} style={styles.diagCard}>
            <View style={styles.diagTop}>
              <View style={styles.diagLeft}>
                {d.failed ? (
                  <XCircle size={16} color={colors.danger} />
                ) : (
                  <CheckCircle2 size={16} color={colors.primary} />
                )}
                <Text style={styles.diagName}>{d.idx}</Text>
              </View>
              <StatusBadge label={d.badge} tone={d.tone} />
            </View>
            <Text style={styles.diagDetail}>{d.detail}</Text>
          </AppCard>
        ))}

        <AppCard style={styles.receiverCard}>
          <Text style={styles.receiverLabel}>Người đăng ký nhận</Text>
          <Text style={styles.receiverName}>Nguyễn Thị Mai (U70)</Text>
          <Text style={styles.receiverItem}>1x Phần cơm chay & rau củ</Text>
        </AppCard>

        <View style={styles.actions}>
          <AppButton
            title="Quét lại mã QR"
            leftIcon={<QrCode size={16} color="#FFFFFF" />}
            onPress={() => navigation.replace('HandoverScanner', { mode: 'give' })}
          />
          <AppButton
            title="Nhập mã PIN 4 số thủ công"
            variant="outline"
            leftIcon={<Keyboard size={16} color={colors.primary} />}
            onPress={() => navigation.replace('HandoverPin')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing['3xl'], gap: spacing.md },
  errorHero: {
    backgroundColor: '#7F1D1D',
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  bigAlertCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  errorTitle: { ...typography.h2, color: '#FFFFFF', textAlign: 'center' },
  errorSub: { fontSize: 12.5, fontWeight: '600', color: '#FECACA', textAlign: 'center' },
  errorDesc: { fontSize: 12, color: '#FEE2E2', lineHeight: 18, textAlign: 'center' },
  diagHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  diagTitle: { ...typography.overline, color: colors.textSecondary },
  diagCount: { fontSize: 12, fontWeight: '700', color: colors.textSecondary },
  diagCard: { gap: 4, padding: spacing.md },
  diagTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  diagLeft: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 },
  diagName: { fontSize: 13, fontWeight: '700', color: colors.textPrimary, flexShrink: 1 },
  diagDetail: { fontSize: 12, color: colors.textSecondary, marginLeft: 22 },
  receiverCard: { gap: 2, backgroundColor: colors.surfaceMuted },
  receiverLabel: { fontSize: 11, color: colors.textSecondary },
  receiverName: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
  receiverItem: { fontSize: 12, color: colors.textSecondary },
  actions: { gap: spacing.sm, marginTop: spacing.sm },
});
