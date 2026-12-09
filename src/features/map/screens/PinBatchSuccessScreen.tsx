import React from 'react';
import { Share, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CheckCircle2, MapPin, Share2, Zap } from 'lucide-react-native';
import { AppButton, AppCard, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, radius, spacing, typography } from '../../../theme';
import { RootStackParamList } from '../../../app/navigation/types';
import { formatUnitLabel, useMapRescueStore } from '../store/mapRescueStore';

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type RouteP = RouteProp<RootStackParamList, 'PinBatchSuccess'>;

export function PinBatchSuccessScreen() {
  const navigation = useNavigation<NavProp>();
  const { params } = useRoute<RouteP>();
  const batch = useMapRescueStore((s) =>
    s.batches.find((b) => b.id === params.batchId)
  );

  const handleShare = async () => {
    await Share.share({
      message: `Optimeal: ${batch?.title ?? 'Mẻ cứu trợ mới'} tại ${batch?.address ?? 'TP.HCM'} (${batch?.pickupStartTime} - ${batch?.pickupEndTime}).`,
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Đăng thành công" onBack={() => navigation.popToTop()} />

      <View style={styles.container}>
        <View style={styles.iconCircle}>
          <CheckCircle2 size={44} color={colors.primary} />
        </View>

        <StatusBadge label="TÍN HIỆU ĐANG PHÁT SÓNG" tone="primary" />
        <Text style={styles.title}>Mẻ đã ghim thành công!</Text>
        <Text style={styles.desc}>
          Cộng đồng & các tình nguyện viên quanh bạn đã có thể nhìn thấy ngay trên bản đồ cứu trợ theo thời gian thực.
        </Text>

        <AppCard style={styles.impactCard}>
          <View style={styles.impactTop}>
            <Zap size={16} color={colors.accentOrange} />
            <Text style={styles.impactOverline}>TÁC ĐỘNG ƯỚC TÍNH</Text>
          </View>
          <Text style={styles.impactText}>
            Bạn vừa cứu <Text style={styles.boldGreen}>~112kg CO₂e</Text> và mang lại{' '}
            <Text style={styles.boldGreen}>~35 bữa ăn</Text> ấm lòng!
          </Text>
        </AppCard>

        {batch && (
          <AppCard style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <StatusBadge
                label={`${batch.quantityTotal} ${formatUnitLabel(batch.unit)}`}
                tone="primary"
              />
              <Text style={styles.code}>#GR-2024-889</Text>
            </View>
            <Text style={styles.batchTitle}>{batch.title}</Text>
            <View style={styles.addrRow}>
              <MapPin size={14} color={colors.primary} />
              <Text style={styles.addrText}>
                Nhận: {batch.pickupStartTime} - {batch.pickupEndTime} • {batch.address}
              </Text>
            </View>
          </AppCard>
        )}

        <View style={styles.actions}>
          <AppButton
            title="Xem vị trí ghim trên Bản đồ"
            onPress={() => navigation.popToTop()}
          />
          <AppButton
            title="Chia sẻ liên kết (Zalo / Facebook)"
            variant="outline"
            leftIcon={<Share2 size={16} color={colors.primary} />}
            onPress={handleShare}
          />
          {batch && (
            <AppButton
              title="Quản lý mẻ đã đăng"
              variant="secondary"
              onPress={() =>
                navigation.replace('ManageBatch', { batchId: batch.id })
              }
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: spacing.lg, alignItems: 'center' },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  title: { ...typography.h1, fontSize: 22, color: colors.textPrimary, marginTop: spacing.sm },
  desc: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  impactCard: { width: '100%', marginTop: spacing.lg, backgroundColor: colors.primaryLight },
  impactTop: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  impactOverline: { ...typography.overline, color: colors.primaryDark },
  impactText: { fontSize: 14, color: colors.textPrimary, marginTop: 4 },
  boldGreen: { fontWeight: '700', color: colors.primary },
  summaryCard: { width: '100%', marginTop: spacing.md, gap: spacing.xs },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  code: { fontSize: 12, fontWeight: '700', color: colors.textSecondary },
  batchTitle: { ...typography.h3, color: colors.textPrimary },
  addrRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  addrText: { fontSize: 12, color: colors.textSecondary, flex: 1 },
  actions: { width: '100%', gap: spacing.sm, marginTop: spacing.xl },
});
