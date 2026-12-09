import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Delete, QrCode } from 'lucide-react-native';
import { AppButton, AppCard, AppHeader, StatusBadge } from '../../../shared/components';
import { colors, radius, spacing, typography } from '../../../theme';
import { RootStackParamList } from '../../../app/navigation/types';
import { useMapRescueStore } from '../store/mapRescueStore';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLEAR', '0', 'BACK'];

export function HandoverPinScreen() {
  const navigation = useNavigation<NavProp>();
  const verifyHandoverByPin = useMapRescueStore((s) => s.verifyHandoverByPin);
  const reservations = useMapRescueStore((s) => s.reservations);

  const [pin, setPin] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activePinHint =
    reservations.find((r) => r.status === 'active')?.pinCode ?? '8924';

  const handleKey = (key: string) => {
    setErrorMsg(null);
    if (key === 'CLEAR') {
      setPin('');
      return;
    }
    if (key === 'BACK') {
      setPin((p) => p.slice(0, -1));
      return;
    }
    if (pin.length < 4) {
      setPin((p) => p + key);
    }
  };

  const handleSubmit = () => {
    if (pin.length !== 4) {
      setErrorMsg('Vui lòng nhập đủ 4 chữ số xác thực.');
      return;
    }
    const result = verifyHandoverByPin(pin);
    if (result.ok && result.reservation) {
      navigation.replace('HandoverSuccess', {
        handshakeCode: result.reservation.handshakeCode ?? '#HS-99420',
        batchId: result.reservation.batchId,
      });
      return;
    }
    if (result.reason === 'used' || result.reason === 'expired') {
      navigation.navigate('HandoverError');
      return;
    }
    setErrorMsg(`Mã PIN chưa khớp. Gợi ý vé hiện tại: ${activePinHint}`);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Nhập mã 4 số thủ công" onBack={() => navigation.goBack()} />

      <View style={styles.container}>
        <StatusBadge label="CHẾ ĐỘ DỰ PHÒNG QUÉT" tone="warning" />
        <Text style={styles.desc}>
          Dùng khi camera mờ, mã QR bị rách hoặc màn hình đối phương bị nứt.
        </Text>

        <AppCard style={styles.ticketMini}>
          <Text style={styles.ticketOrg}>Bếp Ăn Thiện Tâm</Text>
          <Text style={styles.ticketMeta}>Mã vé giữ chỗ: #FD-89240 • Demo PIN: {activePinHint}</Text>
        </AppCard>

        <Text style={styles.pinLabel}>MÃ PIN 4 CHỮ SỐ XÁC THỰC</Text>
        <View style={styles.pinRow}>
          {[0, 1, 2, 3].map((i) => (
            <View
              key={i}
              style={[styles.pinBox, pin[i] ? styles.pinBoxFilled : undefined]}
            >
              <Text style={styles.pinChar}>{pin[i] ?? ''}</Text>
            </View>
          ))}
        </View>

        {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

        <Text style={styles.pinHint}>
          Mã PIN 4 số nằm ngay bên dưới mã QR trên màn hình vé giữ chỗ của người nhận.
        </Text>

        {/* Numeric Keypad */}
        <View style={styles.keypad}>
          {KEYS.map((k) => {
            const isAction = k === 'CLEAR' || k === 'BACK';
            return (
              <Pressable
                key={k}
                onPress={() => handleKey(k)}
                style={({ pressed }) => [
                  styles.keyBtn,
                  isAction && styles.keyBtnAction,
                  pressed && { opacity: 0.7 },
                ]}
              >
                {k === 'BACK' ? (
                  <Delete size={20} color={colors.textPrimary} />
                ) : k === 'CLEAR' ? (
                  <Text style={styles.clearText}>XOÁ HẾT</Text>
                ) : (
                  <Text style={styles.keyText}>{k}</Text>
                )}
              </Pressable>
            );
          })}
        </View>

        <View style={styles.actions}>
          <AppButton title="Xác nhận mã PIN" onPress={handleSubmit} />
          <AppButton
            title="Bật lại máy ảnh quét QR"
            variant="outline"
            leftIcon={<QrCode size={16} color={colors.primary} />}
            onPress={() => navigation.replace('HandoverScanner', { mode: 'give' })}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: spacing.lg, alignItems: 'center' },
  desc: {
    fontSize: 12.5,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  ticketMini: { width: '100%', marginTop: spacing.md, alignItems: 'center' },
  ticketOrg: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
  ticketMeta: { fontSize: 12, color: colors.primary, fontWeight: '600', marginTop: 2 },
  pinLabel: {
    ...typography.overline,
    color: colors.textSecondary,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  pinRow: { flexDirection: 'row', gap: spacing.md },
  pinBox: {
    width: 54,
    height: 58,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinBoxFilled: { borderColor: colors.primary, backgroundColor: colors.primaryLight },
  pinChar: { fontSize: 24, fontWeight: '800', color: colors.primaryDark },
  errorText: { fontSize: 12, color: colors.danger, fontWeight: '600', marginTop: spacing.sm },
  pinHint: {
    fontSize: 11.5,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.sm,
    width: '100%',
    marginTop: spacing.lg,
  },
  keyBtn: {
    width: '31%',
    height: 52,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyBtnAction: { backgroundColor: colors.surfaceMuted },
  keyText: { fontSize: 20, fontWeight: '700', color: colors.textPrimary },
  clearText: { fontSize: 11, fontWeight: '700', color: colors.danger },
  actions: { width: '100%', gap: spacing.sm, marginTop: spacing.lg },
});
