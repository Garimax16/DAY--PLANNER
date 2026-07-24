import React, {useEffect} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

import {colors, radii, spacing} from '@constants/theme';
import useHapticFeedback from '@hooks/useHapticFeedback';

import {
  BLOCK_HORIZONTAL_INSET,
  MIN_DURATION_MINUTES,
  RESIZE_HANDLE_HEIGHT,
  RULER_WIDTH,
  TIMELINE_HEIGHT,
} from '../constants';
import {TimeBlock as TimeBlockType} from '../types';
import {durationToPx, formatClock, minutesToY, snapMinutes, yToMinutes} from '../utils/time';

const MIN_DURATION_PX = durationToPx(MIN_DURATION_MINUTES);
const TAP_MAX_DISTANCE = 8;

type Props = {
  block: TimeBlockType;
  isConflicting: boolean;
  onCommitTimes: (id: string, startMinutes: number, endMinutes: number) => void;
  onPress: (id: string) => void;
  /**
   * The block sits inside a scrollable timeline. Without this, the block's
   * own Pan gesture and the ScrollView's native pan can both recognize the
   * same touch, and the block visibly fights the scrolling content mid-drag.
   * Disabling scroll for the duration of any block gesture removes the
   * ambiguity entirely instead of relying on gesture-priority tuning.
   */
  onGestureActiveChange: (active: boolean) => void;
};

const TimeBlock = ({
  block,
  isConflicting,
  onCommitTimes,
  onPress,
  onGestureActiveChange,
}: Props) => {
  const {triggerSnapHaptic} = useHapticFeedback();

  const isVeryShort = block.endMinutes - block.startMinutes < 30;

  const top = useSharedValue(minutesToY(block.startMinutes));
  const height = useSharedValue(minutesToY(block.endMinutes) - minutesToY(block.startMinutes));
  const isGesturing = useSharedValue(false);

  
  const startTop = useSharedValue(0);
  const fixedEdge = useSharedValue(0);
  const lastHapticSlot = useSharedValue(0);

  useEffect(() => {
    if (!isGesturing.value) {
      top.value = minutesToY(block.startMinutes);
      height.value = minutesToY(block.endMinutes) - minutesToY(block.startMinutes);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [block.startMinutes, block.endMinutes]);

  const maybeHaptic = (currentMinutes: number) => {
    'worklet';
    if (currentMinutes !== lastHapticSlot.value) {
      lastHapticSlot.value = currentMinutes;
      runOnJS(triggerSnapHaptic)();
    }
  };


  const tapGesture = Gesture.Tap()
    .maxDistance(TAP_MAX_DISTANCE)
    .onEnd(() => {
      runOnJS(onPress)(block.id);
    });

  const movePan = Gesture.Pan()
    .onBegin(() => {
      runOnJS(onGestureActiveChange)(true);
    })
    .onStart(() => {
      isGesturing.value = true;
      startTop.value = top.value;
      lastHapticSlot.value = snapMinutes(yToMinutes(top.value));
    })
    .onUpdate(event => {
      const rawTop = startTop.value + event.translationY;
      const snappedTop = minutesToY(snapMinutes(yToMinutes(rawTop)));
      const clampedTop = Math.min(Math.max(snappedTop, 0), TIMELINE_HEIGHT - height.value);
      top.value = clampedTop;
      maybeHaptic(yToMinutes(clampedTop));
    })
    .onEnd(() => {
      isGesturing.value = false;
      const finalStart = snapMinutes(yToMinutes(top.value));
      const duration = block.endMinutes - block.startMinutes;
      runOnJS(onCommitTimes)(block.id, finalStart, finalStart + duration);
    })
    .onFinalize(() => {
      runOnJS(onGestureActiveChange)(false);
    });

  const bodyGesture = Gesture.Race(tapGesture, movePan);

  const resizeTopPan = Gesture.Pan()
    // Generous hit area, mostly extending upward, so short (min-duration)
    // blocks — whose 22px-tall visual handles would otherwise touch or
    // overlap — still have a comfortable, grabbable target.
    .hitSlop({top: 14, bottom: 4})
    .onBegin(() => {
      runOnJS(onGestureActiveChange)(true);
    })
    .onStart(() => {
      isGesturing.value = true;
      startTop.value = top.value;
      fixedEdge.value = top.value + height.value; 
      lastHapticSlot.value = snapMinutes(yToMinutes(top.value));
    })
    .onUpdate(event => {
      const rawTop = startTop.value + event.translationY;
      const snappedTop = minutesToY(snapMinutes(yToMinutes(rawTop)));
      const maxTop = fixedEdge.value - MIN_DURATION_PX;
      const clampedTop = Math.min(Math.max(snappedTop, 0), maxTop);
      top.value = clampedTop;
      height.value = fixedEdge.value - clampedTop;
      maybeHaptic(yToMinutes(clampedTop));
    })
    .onEnd(() => {
      isGesturing.value = false;
      const finalStart = snapMinutes(yToMinutes(top.value));
      runOnJS(onCommitTimes)(block.id, finalStart, block.endMinutes);
    })
    .onFinalize(() => {
      runOnJS(onGestureActiveChange)(false);
    });

  const resizeBottomPan = Gesture.Pan()
    .hitSlop({top: 4, bottom: 14})
    .onBegin(() => {
      runOnJS(onGestureActiveChange)(true);
    })
    .onStart(() => {
      isGesturing.value = true;
      fixedEdge.value = top.value; // top edge stays put
      lastHapticSlot.value = snapMinutes(yToMinutes(top.value + height.value));
    })
    .onUpdate(event => {
      const rawBottom = fixedEdge.value + height.value + event.translationY;
      const snappedBottom = minutesToY(snapMinutes(yToMinutes(rawBottom)));
      const minBottom = fixedEdge.value + MIN_DURATION_PX;
      const clampedBottom = Math.max(Math.min(snappedBottom, TIMELINE_HEIGHT), minBottom);
      height.value = clampedBottom - fixedEdge.value;
      maybeHaptic(yToMinutes(clampedBottom));
    })
    .onEnd(() => {
      isGesturing.value = false;
      const finalEnd = snapMinutes(yToMinutes(top.value + height.value));
      runOnJS(onCommitTimes)(block.id, block.startMinutes, finalEnd);
    })
    .onFinalize(() => {
      runOnJS(onGestureActiveChange)(false);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    top: top.value,
    height: height.value,
  }));

  return (
    <Animated.View
      style={[
        styles.container,
        animatedStyle,
        {
          backgroundColor: isConflicting ? colors.conflictSurface : block.color + '22',
          borderColor: isConflicting ? colors.conflict : block.color,
        },
      ]}>
      <GestureDetector gesture={bodyGesture}>
        <View style={styles.body}>
          <Text numberOfLines={1} style={[styles.title, {color: colors.textPrimary}]}>
            {block.title || 'New block'}
          </Text>
          {!isVeryShort && (
            <Text numberOfLines={1} style={styles.timeRange}>
              {formatClock(block.startMinutes)} – {formatClock(block.endMinutes)}
            </Text>
          )}
          {isConflicting && (
            <View style={styles.conflictBadge}>
              <Text style={styles.conflictBadgeText}>Conflict</Text>
            </View>
          )}
        </View>
      </GestureDetector>

      <GestureDetector gesture={resizeTopPan}>
        <View style={styles.edgeHandle}>
          <View style={styles.grabber} />
        </View>
      </GestureDetector>

      <GestureDetector gesture={resizeBottomPan}>
        <View style={[styles.edgeHandle, styles.bottomHandle]}>
          <View style={styles.grabber} />
        </View>
      </GestureDetector>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: RULER_WIDTH + BLOCK_HORIZONTAL_INSET,
    right: BLOCK_HORIZONTAL_INSET,
    borderRadius: radii.md,
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  body: {
    flex: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    justifyContent: 'center',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
  },
  timeRange: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  conflictBadge: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    backgroundColor: colors.conflict,
    borderRadius: radii.sm,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  conflictBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },
  edgeHandle: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: RESIZE_HANDLE_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomHandle: {
    top: undefined,
    bottom: 0,
  },
  grabber: {
    width: 22,
    height: 2.5,
    borderRadius: 2,
    backgroundColor: colors.textMuted,
    opacity: 0.6,
  },
});

export default TimeBlock;
