import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { colors, spacing } from '../../../theme';

interface PinStepHeaderProps {
  currentStep: 1 | 2 | 3;
}

const STEPS = [
  { num: 1, label: 'Vị trí' },
  { num: 2, label: 'Thông tin' },
  { num: 3, label: 'Xác nhận' },
] as const;

export function PinStepHeader({ currentStep }: PinStepHeaderProps) {
  return (
    <View style={styles.container}>
      {STEPS.map((s, idx) => {
        const isDone = s.num < currentStep;
        const isActive = s.num === currentStep;
        return (
          <React.Fragment key={s.num}>
            <View style={styles.stepItem}>
              <View
                style={[
                  styles.circle,
                  (isDone || isActive) && styles.circleActive,
                ]}
              >
                {isDone ? (
                  <Check size={13} color="#FFFFFF" />
                ) : (
                  <Text
                    style={[
                      styles.num,
                      (isDone || isActive) && styles.numActive,
                    ]}
                  >
                    {s.num}
                  </Text>
                )}
              </View>
              <Text
                style={[
                  styles.label,
                  (isDone || isActive) && styles.labelActive,
                ]}
              >
                {s.label}
              </Text>
            </View>
            {idx < STEPS.length - 1 && (
              <View
                style={[
                  styles.line,
                  s.num < currentStep && styles.lineActive,
                ]}
              />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  stepItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleActive: { backgroundColor: colors.primary },
  num: { fontSize: 12, fontWeight: '700', color: colors.textSecondary },
  numActive: { color: '#FFFFFF' },
  label: { fontSize: 12, fontWeight: '600', color: colors.textSecondary },
  labelActive: { color: colors.primary, fontWeight: '700' },
  line: {
    flex: 1,
    height: 2,
    backgroundColor: colors.border,
    marginHorizontal: spacing.sm,
  },
  lineActive: { backgroundColor: colors.primary },
});
