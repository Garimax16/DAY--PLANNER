import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {colors, spacing} from '@constants/theme';

import {DAY_END_MIN, DAY_START_MIN, RULER_WIDTH, TIMELINE_HEIGHT} from '../constants';
import {minutesToY} from '../utils/time';

const HOUR_MARKS: number[] = [];
for (let m = DAY_START_MIN; m <= DAY_END_MIN; m += 60) {
  HOUR_MARKS.push(m);
}

const formatHourLabel = (minutes: number): string => {
  const hour24 = minutes / 60;
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12} ${period}`;
};

/**
 * Purely decorative hour labels + gridlines for the timeline background.
 * Rendered with pointerEvents="none" so taps pass through to the canvas's
 * tap-to-create gesture underneath.
 */
const HourRuler = () => {
  return (
    <View style={styles.container} pointerEvents="none">
      {HOUR_MARKS.map(minutes => (
        <View key={minutes} style={[styles.row, {top: minutesToY(minutes)}]}>
          <Text style={styles.label}>{formatHourLabel(minutes)}</Text>
          <View style={styles.gridline} />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: TIMELINE_HEIGHT,
  },
  row: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  label: {
    width: RULER_WIDTH,
    paddingLeft: spacing.sm,
    fontSize: 12,
    color: colors.textMuted,
    transform: [{translateY: -7}],
  },
  gridline: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
});

export default HourRuler;
