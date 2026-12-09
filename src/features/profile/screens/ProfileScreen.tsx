import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton, AppCard, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, spacing, typography } from '../../../theme';
import { useAuthStore } from '../../auth';

/**
 * Tab Hồ sơ (Module 5: 05.01 - 05.14 - Thành viên 5 phụ trách)
 */
export function ProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Hồ sơ cá nhân" hasUnreadNotification onPressNotification={() => {}} />
      <ScrollView contentContainerStyle={styles.content}>
        <AppCard>
          <StatusBadge label={`Cấp ${user?.level ?? 5} • ${user?.levelTitle ?? 'Người gieo mầm'}`} />
          <Text style={styles.name}>{user?.fullName ?? 'Nguyễn Văn Minh'}</Text>
          <Text style={styles.meta}>
            Mã giới thiệu: {user?.referralCode ?? 'CK-MINH77'} • {user?.ecoPoints ?? 2840} Điểm Eco
          </Text>
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{user?.stats.kgShared ?? 142.5} kg</Text>
              <Text style={styles.statLabel}>Đã chia sẻ</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{user?.stats.mealsServed ?? 650} suất</Text>
              <Text style={styles.statLabel}>Đã phục vụ</Text>
            </View>
          </View>
          <View style={styles.cta}>
            <AppButton title="Đăng xuất (Demo)" onPress={logout} variant="secondary" />
          </View>
        </AppCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.lg },
  name: { ...typography.h2, color: colors.textPrimary, marginTop: spacing.md },
  meta: { ...typography.caption, color: colors.textSecondary, marginTop: spacing.xs },
  statsRow: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg },
  statBox: {
    flex: 1,
    padding: spacing.md,
    borderRadius: 12,
    backgroundColor: colors.surfaceMuted,
  },
  statValue: { ...typography.h2, color: colors.primary },
  statLabel: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  cta: { marginTop: spacing.lg },
});
