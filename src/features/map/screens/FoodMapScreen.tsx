import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton, AppCard, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, spacing, typography } from '../../../theme';

/**
 * Tab Bản đồ (Module 3: 03.01 - 03.20 - Thành viên 3 phụ trách)
 */
export function FoodMapScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Bản đồ" hasUnreadNotification onPressNotification={() => {}} />
      <View style={styles.content}>
        <AppCard>
          <StatusBadge label="Tất cả (28) • Rau củ • Cơm 0đ" />
          <Text style={styles.title}>Bản đồ thực phẩm quanh bạn</Text>
          <Text style={styles.desc}>
            Tích hợp react-native-maps, @gorhom/bottom-sheet, Ghim mẻ 3 bước (03.04–03.07), Giữ
            chỗ vé QR/PIN (03.09–03.10) và Quét QR bàn giao (03.12–03.15).
          </Text>
          <View style={styles.cta}>
            <AppButton title="+ Ghim mẻ mới" onPress={() => {}} />
          </View>
        </AppCard>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, padding: spacing.lg },
  title: { ...typography.h2, color: colors.textPrimary, marginTop: spacing.md },
  desc: { ...typography.body, color: colors.textSecondary, marginTop: spacing.xs },
  cta: { marginTop: spacing.lg },
});
