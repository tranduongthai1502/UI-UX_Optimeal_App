import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CheckCircle2, HeartHandshake, Leaf, Sparkles } from 'lucide-react-native';
import { AppButton, AppCard, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, spacing, typography } from '../../../theme';
import { RootStackParamList } from '../../../app/navigation/types';

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type RouteP = RouteProp<RootStackParamList, 'HandoverSuccess'>;

export function HandoverSuccessScreen() {
  const navigation = useNavigation<NavProp>();
  const { params } = useRoute<RouteP>();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Bàn giao hoàn tất" onBack={() => navigation.popToTop()} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.iconCircle}>
          <CheckCircle2 size={44} color={colors.primary} />
        </View>

        <StatusBadge label="XÁC THỰC 2 CHIỀU THÀNH CÔNG" tone="primary" />
        <Text style={styles.title}>Bàn giao hoàn tất!</Text>
        <Text style={styles.sub}>
          Bạn và Người nhận đã xác thực 2 chiều thành công (Double-handshake verified).
        </Text>

        <AppCard style={styles.rewardCard}>
          <View style={styles.rewardHeader}>
            <Sparkles size={16} color={colors.accentOrange} />
            <Text style={styles.rewardOverline}>PHẦN THƯỞNG & TÁC ĐỘNG</Text>
          </View>
          <View style={styles.rewardGrid}>
            <View style={styles.rewardItem}>
              <Text style={styles.rewardVal}>+25</Text>
              <Text style={styles.rewardLbl}>Điểm Xanh Yêu Thương</Text>
            </View>
            <View style={styles.rewardItem}>
              <Text style={styles.rewardVal}>+1</Text>
              <Text style={styles.rewardLbl}>Bữa ăn đã cứu trợ</Text>
            </View>
            <View style={styles.rewardItem}>
              <Text style={styles.rewardVal}>-2.4kg</Text>
              <Text style={styles.rewardLbl}>CO₂e môi trường</Text>
            </View>
          </View>
        </AppCard>

        <AppCard style={styles.receiptCard}>
          <Text style={styles.receiptTitle}>Thông tin biên nhận</Text>
          <Text style={styles.mealName}>1x Cơm Trưa 0 Đồng & Canh Rau Củ</Text>
          <Text style={styles.mealSub}>Món chay dinh dưỡng • Thực phẩm tươi ngon</Text>

          <View style={styles.row}>
            <Text style={styles.rowLabel}>Mã bàn giao</Text>
            <Text style={styles.rowVal}>{params.handshakeCode}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Thời gian xác thực</Text>
            <Text style={styles.rowVal}>11:32 Hôm nay</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Người nhận</Text>
            <Text style={styles.rowVal}>Nguyễn Văn An (090•••678)</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Phương thức bảo đảm</Text>
            <Text style={styles.rowVal}>Mã OTP 2 đầu khớp</Text>
          </View>
        </AppCard>

        <View style={styles.thankBox}>
          <HeartHandshake size={18} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={styles.thankTitle}>Cảm ơn tấm lòng của bạn!</Text>
            <Text style={styles.thankSub}>
              Mỗi suất ăn bạn trao đi giúp giảm thiểu lãng phí và tiếp thêm hơi ấm cho cộng đồng.
            </Text>
          </View>
          <Leaf size={16} color={colors.primary} />
        </View>

        <View style={styles.actions}>
          <AppButton
            title="Quay lại Bản đồ chính"
            onPress={() => navigation.popToTop()}
          />
          <AppButton
            title="Xem lịch sử mẻ thực phẩm"
            variant="outline"
            onPress={() =>
              navigation.replace('BatchProgress', { batchId: params.batchId })
            }
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, alignItems: 'center', paddingBottom: spacing['3xl'] },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  title: { ...typography.h1, fontSize: 22, color: colors.textPrimary, marginTop: spacing.sm },
  sub: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
  rewardCard: {
    width: '100%',
    marginTop: spacing.lg,
    backgroundColor: colors.primaryLight,
  },
  rewardHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: spacing.sm },
  rewardOverline: { ...typography.overline, color: colors.primaryDark },
  rewardGrid: { flexDirection: 'row', gap: spacing.sm },
  rewardItem: { flex: 1, alignItems: 'center' },
  rewardVal: { fontSize: 18, fontWeight: '800', color: colors.primary },
  rewardLbl: { fontSize: 11, color: colors.textSecondary, textAlign: 'center', marginTop: 2 },
  receiptCard: { width: '100%', marginTop: spacing.md, gap: 6 },
  receiptTitle: { ...typography.overline, color: colors.textSecondary },
  mealName: { ...typography.h3, color: colors.textPrimary },
  mealSub: { fontSize: 12, color: colors.textSecondary, marginBottom: spacing.sm },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  rowLabel: { fontSize: 12.5, color: colors.textSecondary },
  rowVal: { fontSize: 12.5, fontWeight: '700', color: colors.textPrimary },
  thankBox: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: spacing.md,
  },
  thankTitle: { fontSize: 13, fontWeight: '700', color: colors.textPrimary },
  thankSub: { fontSize: 11.5, color: colors.textSecondary, marginTop: 2 },
  actions: { width: '100%', gap: spacing.sm, marginTop: spacing.xl },
});
