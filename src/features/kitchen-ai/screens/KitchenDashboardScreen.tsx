import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton, AppCard, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, spacing, typography } from '../../../theme';

/**
 * Tab Bếp AI (Module 4: 04.01 - 04.20 - Thành viên 4 phụ trách)
 */
export function KitchenDashboardScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Trợ lý AI Bếp ăn" onPressProfile={() => {}} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.headline}>Hôm nay, mình nấu gì?</Text>
        <Text style={styles.subheadline}>Bữa ngon từ những gì bạn đang có.</Text>

        <AppCard>
          <Text style={styles.cardLabel}>Nguyên liệu hiện có trong kho</Text>
          <Text style={styles.count}>12 loại nguyên liệu</Text>
          <View style={styles.warningBox}>
            <StatusBadge label="3 loại cần dùng trong 24 giờ: Cải bó xôi, nấm, đậu phụ" tone="warning" />
          </View>
          <View style={styles.cta}>
            <AppButton title="Tạo thực đơn mới →" onPress={() => {}} />
          </View>
        </AppCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.md },
  headline: { ...typography.h1, color: colors.textPrimary },
  subheadline: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.sm },
  cardLabel: { ...typography.bodyMedium, color: colors.textSecondary },
  count: { fontSize: 28, fontWeight: '700', color: colors.primary, marginTop: spacing.xs },
  warningBox: { marginTop: spacing.md },
  cta: { marginTop: spacing.lg },
});
