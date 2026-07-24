import React, {useEffect} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import {colors, radii, spacing} from '@constants/theme';

const AUTO_DISMISS_MS = 4000;

type Props = {
  visible: boolean;
  onUndo: () => void;
  onDismiss: () => void;
};

const UndoSnackbar = ({visible, onUndo, onDismiss}: Props) => {
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(onDismiss, AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, [visible, onDismiss]);

  if (!visible) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Block deleted</Text>
      <Pressable onPress={onUndo} hitSlop={8}>
        <Text style={styles.undo}>Undo</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    bottom: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.textPrimary,
    borderRadius: radii.md,
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  undo: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: '700',
  },
});

export default UndoSnackbar;
