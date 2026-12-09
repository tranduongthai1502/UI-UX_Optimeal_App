import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CheckCircle2, Clock, Leaf, MapPin, ShieldCheck } from 'lucide-react-native';
import { AppButton, AppCard, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, radius, spacing, typography } from '../../../theme';
import { RootStackParamList } from '../../../app/navigation/types';
import { PinStepHeader } from '../components/PinStepHeader';
import {
  STITCH_IMAGES,
  formatCategoryLabel,
  formatUnitLabel,
  useMapRescueStore,
} from '../store/mapRescueStore';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export function PinBatchStep3Screen() {
  const navigation = useNavigation<NavProp>();
  const draft = useMapRescueStore((s) => s.draft);
  const publishDraftBatch = useMapRescueStore((s) => s.publishDraftBatch);
  const [agreed, setAgreed] = useState(true);

  const handlePublish = () => {
    const created = publishDraftBatch();
    navigation.replace('PinBatchSuccess', { batchId: created.id });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Ghim Mẻ Mới • Xác Nhận" onBack={() => navigation.goBack()} />
      <PinStepHeader currentStep={3} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.overline}>QUY TRÌNH CÔNG BỐ • BƯỚC 3 / 3</Text>
        <Text style={styles.title}>Sẵn sàng chia sẻ yêu thương</Text>
        <Text style={styles.sub}>
          Kiểm tra lại thông tin mẻ thực phẩm trước khi phát hành lên bản đồ cộng đồng.
        </Text>

        <Text style={styles.previewLabel}>XEM TRƯỚC HIỂN THỊ THỰC TẾ (CHẾ ĐỘ NGƯỜI NHẬN)</Text>
        <AppCard style={styles.previewCard}>
          <Image
            source={{ uri: STITCH_IMAGES[draft.category] }}
            style={styles.previewHeroImg}
          />
          <View style={styles.badgeRow}>
            <StatusBadge label="Cấp thiết - Còn 4 giờ" tone="urgent" />
            <StatusBadge
              label={`${formatCategoryLabel(draft.category)} • ${draft.quantityTotal} ${formatUnitLabel(draft.unit)}`}
              tone="primary"
            />
          </View>
          <Text style={styles.previewTitle}>{draft.title}</Text>
          <Text style={styles.freeTag}>Miễn phí 100%</Text>

          <View style={styles.infoRow}>
            <Clock size={14} color={colors.primary} />
            <Text style={styles.infoText}>
              {draft.pickupStartTime} – {draft.pickupEndTime} ({draft.pickupDate})
            </Text>
          </View>
          <View style={styles.infoRow}>
            <MapPin size={14} color={colors.primary} />
            <Text style={styles.infoText}>
              {draft.address}, {draft.district}
            </Text>
          </View>
        </AppCard>

        <View style={styles.impactGrid}>
          <AppCard style={styles.impactBox}>
            <Leaf size={18} color={colors.primary} />
            <Text style={styles.impactVal}>
              ~{Math.round(draft.quantityTotal * 2.5)} kg
            </Text>
            <Text style={styles.impactLbl}>Giảm phát thải CO₂e</Text>
          </AppCard>
          <AppCard style={styles.impactBox}>
            <CheckCircle2 size={18} color={colors.accentOrange} />
            <Text style={styles.impactVal}>
              ~{Math.max(10, Math.round(draft.quantityTotal * 0.8))} suất
            </Text>
            <Text style={styles.impactLbl}>Bữa ăn cộng đồng</Text>
          </AppCard>
        </View>

        <Pressable
          onPress={() => setAgreed((v) => !v)}
          style={styles.agreeRow}
        >
          <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
            {agreed && <ShieldCheck size={14} color="#FFFFFF" />}
          </View>
          <Text style={styles.agreeText}>
            Cam kết an toàn thực phẩm: Thực phẩm còn hạn sử dụng, được bảo quản sạch sẽ và không thu phí sai quy định.
          </Text>
        </Pressable>

        <View style={{ marginTop: spacing.lg, gap: spacing.sm }}>
          <AppButton
            title="Công bố lên Bản đồ ngay"
            disabled={!agreed}
            onPress={handlePublish}
          />
          <AppButton
            title="Chỉnh sửa lại thông tin"
            variant="secondary"
            onPress={() => navigation.goBack()}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing['3xl'] },
  overline: { ...typography.overline, color: colors.primary },
  title: { ...typography.h1, fontSize: 21, color: colors.textPrimary, marginTop: 4 },
  sub: { ...typography.body, color: colors.textSecondary, marginTop: 4 },
  previewLabel: {
    ...typography.overline,
    color: colors.textSecondary,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  previewCard: { gap: spacing.xs, overflow: 'hidden' },
  previewHeroImg: {
    width: '100%',
    height: 140,
    borderRadius: radius.md,
    marginBottom: spacing.xs,
  },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  previewTitle: { ...typography.h3, color: colors.textPrimary, marginTop: 4 },
  freeTag: { fontSize: 13, fontWeight: '700', color: colors.primary },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  infoText: { fontSize: 12.5, color: colors.textSecondary, flex: 1 },
  impactGrid: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.md },
  impactBox: { flex: 1, alignItems: 'center', gap: 4 },
  impactVal: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  impactLbl: { fontSize: 11, color: colors.textSecondary, textAlign: 'center' },
  agreeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginTop: spacing.lg,
    backgroundColor: colors.primaryLight,
    padding: spacing.md,
    borderRadius: radius.md,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: { backgroundColor: colors.primary },
  agreeText: { fontSize: 12, color: colors.primaryDark, flex: 1, lineHeight: 18 },
});
