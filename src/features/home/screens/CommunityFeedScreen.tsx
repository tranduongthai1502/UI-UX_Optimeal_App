import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppCard, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, spacing, typography } from '../../../theme';

/**
 * Tab Cộng đồng (Module 2 + Module 5: Community Feed & Leaderboard)
 */
export function CommunityFeedScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Cộng đồng" hasUnreadNotification onPressNotification={() => {}} />
      <ScrollView contentContainerStyle={styles.content}>
        <AppCard>
          <StatusBadge label="Cộng đồng Sống Xanh" />
          <Text style={styles.title}>Bảng tin giải cứu thực phẩm</Text>
          <Text style={styles.desc}>
            Chia sẻ câu chuyện từ bếp thiện nguyện, lời kêu gọi nguyên liệu và truy cập Bảng xếp
            hạng cộng đồng (05.03).
          </Text>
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
});
