import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {colors, radii, spacing} from '@constants/theme';

import {DAY_TOTAL_MIN} from '../constants';
import {formatDuration} from '../utils/time';

type Props = {
  bookedMinutes: number;
  conflictCount: number;
};

const SummaryBar = ({bookedMinutes, conflictCount}: Props) => {
  const freeMinutes = Math.max(DAY_TOTAL_MIN - bookedMinutes, 0);
  const hasConflicts = conflictCount > 0;

  return (
    <View style={styles.container}>
      <View style={styles.stat}>
        <Text style={styles.value}>{formatDuration(bookedMinutes)}</Text>
        <Text style={styles.label}>Booked</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.stat}>
        <Text style={styles.value}>{formatDuration(freeMinutes)}</Text>
        <Text style={styles.label}>Free</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.stat}>
        <Text style={[styles.value, hasConflicts && styles.conflictValue]}>
          {conflictCount}
        </Text>
        <Text style={styles.label}>Conflicts</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    paddingVertical: spacing.md,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
  value: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  conflictValue: {
    color: colors.conflict,
  },
  label: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
});

export default SummaryBar;
