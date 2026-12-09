import React, { useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Crosshair, MapPin } from 'lucide-react-native';
import { AppButton, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, radius, spacing, typography } from '../../../theme';
import { RootStackParamList } from '../../../app/navigation/types';
import {
  InteractiveRescueMap,
  InteractiveRescueMapRef,
} from '../components/InteractiveRescueMap';
import { PinStepHeader } from '../components/PinStepHeader';
import { useMapRescueStore } from '../store/mapRescueStore';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const QUICK_NOTES = [
  '+ Mặt tiền dễ đỗ xe',
  '+ Có bảo vệ giữ hộ',
  '+ Gọi trước khi đến',
];

const SAMPLE_STREETS = [
  { address: '142 Nguyễn Thị Minh Khai', district: 'Phường Võ Thị Sáu, Quận 3, TP.HCM' },
  { address: '68 Cách Mạng Tháng 8', district: 'Phường Võ Thị Sáu, Quận 3, TP.HCM' },
  { address: '88 Hai Bà Trưng', district: 'Phường Bến Nghé, Quận 1, TP.HCM' },
  { address: '189C Cống Quỳnh', district: 'Phường Nguyễn Cư Trinh, Quận 1, TP.HCM' },
];

export function PinBatchStep1Screen() {
  const navigation = useNavigation<NavProp>();
  const draft = useMapRescueStore((s) => s.draft);
  const updateDraft = useMapRescueStore((s) => s.updateDraft);

  const mapRef = useRef<InteractiveRescueMapRef>(null);
  const [pinCoords, setPinCoords] = useState({ xPct: 50, yPct: 48 });

  const handleMovePin = (xPct: number, yPct: number) => {
    const safeX = Number.isFinite(xPct) ? xPct : 50;
    const safeY = Number.isFinite(yPct) ? yPct : 48;
    setPinCoords({ xPct: safeX, yPct: safeY });
    const idx = Math.abs(Math.round(safeX + safeY)) % SAMPLE_STREETS.length;
    const picked = SAMPLE_STREETS[idx] ?? SAMPLE_STREETS[0];
    updateDraft({
      address: picked.address,
      district: picked.district,
      latitude: 10.765 + (safeY / 100) * 0.02,
      longitude: 106.68 + (safeX / 100) * 0.02,
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Ghim Mẻ Mới • Vị Trí" onBack={() => navigation.goBack()} />
      <PinStepHeader currentStep={1} />

      <View style={styles.mapBox}>
        <InteractiveRescueMap
          ref={mapRef}
          batches={[]}
          pinMode
          pinCoords={pinCoords}
          onMovePin={handleMovePin}
          showZoomControls={false}
        />
        <View style={styles.gpsBadge}>
          <StatusBadge label="GPS Độ chính xác: ±4m" tone="primary" />
        </View>
        <Pressable
          onPress={() => {
            mapRef.current?.recenter();
            handleMovePin(50, 48);
          }}
          style={styles.recenterBtn}
        >
          <Crosshair size={16} color={colors.primary} />
          <Text style={styles.recenterText}>Vị trí của tôi</Text>
        </Pressable>
      </View>

      <ScrollView style={styles.form} contentContainerStyle={styles.formContent}>
        <Text style={styles.overline}>ĐIỂM TRAO TẶNG THỰC PHẨM • Q.3</Text>

        <View style={styles.addressCard}>
          <MapPin size={18} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <TextInput
              value={draft.address}
              onChangeText={(address) => updateDraft({ address })}
              style={styles.addressInput}
              placeholder="Số nhà, tên đường..."
            />
            <Text style={styles.districtText}>{draft.district}</Text>
          </View>
        </View>

        <Text style={styles.label}>Ghi chú điểm nhận (không bắt buộc)</Text>
        <TextInput
          value={draft.locationNotes}
          onChangeText={(locationNotes) => updateDraft({ locationNotes })}
          placeholder="Ví dụ: hẻm, tầng lầu..."
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />

        <View style={styles.quickRow}>
          {QUICK_NOTES.map((note) => (
            <Pressable
              key={note}
              onPress={() =>
                updateDraft({ locationNotes: note.replace('+ ', '') })
              }
              style={styles.quickChip}
            >
              <Text style={styles.quickChipText}>{note}</Text>
            </Pressable>
          ))}
        </View>

        <View style={{ marginTop: spacing.lg }}>
          <AppButton
            title="Tiếp tục sang Bước 2: Thông tin mẻ"
            onPress={() => navigation.navigate('PinBatchStep2')}
          />
          <Text style={styles.privacyHint}>
            Địa chỉ chính xác chỉ hiển thị cho người nhận được duyệt
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  mapBox: { height: 240, position: 'relative' },
  gpsBadge: { position: 'absolute', top: spacing.sm, left: spacing.sm },
  recenterBtn: {
    position: 'absolute',
    right: spacing.sm,
    bottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  recenterText: { fontSize: 12, fontWeight: '700', color: colors.primary },
  form: { flex: 1, backgroundColor: colors.surface },
  formContent: { padding: spacing.lg },
  overline: { ...typography.overline, color: colors.primary, marginBottom: spacing.sm },
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surfaceMuted,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  addressInput: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    padding: 0,
  },
  districtText: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  label: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 14,
    color: colors.textPrimary,
  },
  quickRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  quickChip: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderRadius: radius.full,
  },
  quickChipText: { fontSize: 11, fontWeight: '600', color: colors.primary },
  privacyHint: {
    fontSize: 11,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
