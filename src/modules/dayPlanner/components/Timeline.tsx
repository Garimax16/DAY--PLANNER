import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Gesture, GestureDetector, ScrollView} from 'react-native-gesture-handler';
import {runOnJS} from 'react-native-reanimated';

import {colors, spacing} from '@constants/theme';

import {TIMELINE_HEIGHT} from '../constants';
import {TimeBlock as TimeBlockType} from '../types';
import {minutesToY, yToMinutes} from '../utils/time';
import HourRuler from './HourRuler';
import TimeBlock from './TimeBlock';

type Props = {
  blocks: TimeBlockType[];
  conflictingIds: Set<string>;
  onCreateBlock: (tappedMinutes: number) => void;
  onCommitTimes: (id: string, startMinutes: number, endMinutes: number) => void;
  onPressBlock: (id: string) => void;
};

const Timeline = ({blocks, conflictingIds, onCreateBlock, onCommitTimes, onPressBlock}: Props) => {
  // A tap that lands on an existing block is handled by that block's own
  // gesture (see TimeBlock's movePan onEnd tap-detection), so this handler
  // only needs to run when the tap is on genuinely empty timeline space.
  const createTapGesture = Gesture.Tap().onEnd(event => {
    runOnJS(onCreateBlock)(yToMinutes(event.y));
  });

  // Disabled for the duration of any block drag/resize so the ScrollView's
  // own pan can never compete with a block's pan for the same touch.
  const [scrollEnabled, setScrollEnabled] = useState(true);
  const handleBlockGestureActiveChange = (active: boolean) => setScrollEnabled(!active);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{height: TIMELINE_HEIGHT}}
      scrollEnabled={scrollEnabled}
>
      <GestureDetector gesture={createTapGesture}>
        <View style={StyleSheet.absoluteFill} />
      </GestureDetector>

      <HourRuler />

      {blocks.length === 0 && (
        <View style={[styles.emptyHint, {top: minutesToY(9 * 60)}]} pointerEvents="none">
          <Text style={styles.emptyHintText}>Tap anywhere to add your first block</Text>
        </View>
      )}

      {blocks.map(block => (
        <TimeBlock
          key={block.id}
          block={block}
          isConflicting={conflictingIds.has(block.id)}
          onCommitTimes={onCommitTimes}
          onPress={onPressBlock}
          onGestureActiveChange={handleBlockGestureActiveChange}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  emptyHint: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    alignItems: 'center',
  },
  emptyHintText: {
    color: colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
  },
});

export default Timeline;
