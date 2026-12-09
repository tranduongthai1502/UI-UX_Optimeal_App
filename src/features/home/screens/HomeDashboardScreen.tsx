import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton, AppCard, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, spacing, typography } from '../../../theme';
import { useAuthStore } from '../../auth';

/**
 * Tab Trang chủ (Module 2: Home Dashboard - Thành viên 2 phụ trách)
 */
export function HomeDashboardScreen() {
  const user = useAuthStore((s) => s.user);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader
        title="Trang chủ"
        hasUnreadNotification
        onPressNotification={() => {}}
        onPressProfile={() => {}}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <AppCard>
          <StatusBadge label="Bến Nghé, Quận 1 • Bán kính 3km" />
          <Text style={styles.title}>Xin chào, {user?.fullName ?? 'bạn'} 👋</Text>
          <Text style={styles.desc}>
            Module Phần 2 (Home Dashboard): hiển thị thao tác nhanh, mẻ cần giải cứu gấp 24h và
            điểm phát quanh bạn.
          </Text>
          <View style={styles.cta}>
            <AppButton title="Mở rộng bán kính (5km)" onPress={() => {}} />
          </View>
        </AppCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.lg },
  title: { ...typography.h2, color: colors.textPrimary, marginTop: spacing.md },
  desc: { ...typography.body, color: colors.textSecondary, marginTop: spacing.xs },
  cta: { marginTop: spacing.lg },
});
