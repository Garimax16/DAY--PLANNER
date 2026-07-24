import React, {useEffect, useState} from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import {colors, radii, spacing} from '@constants/theme';

import {TimeBlock} from '../types';
import {formatClock} from '../utils/time';

type Props = {
  block: TimeBlock | null;
  onClose: () => void;
  onChangeTitle: (id: string, title: string) => void;
  onDelete: (id: string) => void;
};

const BlockEditorSheet = ({block, onClose, onChangeTitle, onDelete}: Props) => {
  const [titleDraft, setTitleDraft] = useState('');

  useEffect(() => {
    if (block) {
      setTitleDraft(block.title);
    }
  }, [block?.id]);

  if (!block) {
    return null;
  }

  const commitTitle = () => onChangeTitle(block.id, titleDraft.trim());

  const handleClose = () => {
    commitTitle();
    onClose();
  };

  const handleDelete = () => {
    onDelete(block.id);
    onClose();
  };

  return (
    <Modal visible transparent animationType="slide" onRequestClose={handleClose}>
      <Pressable style={styles.backdrop} onPress={handleClose} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.sheetWrapper}>
        <View style={styles.sheet}>
          <View style={[styles.colorDot, {backgroundColor: block.color}]} />
          <TextInput
            style={styles.titleInput}
            value={titleDraft}
            onChangeText={setTitleDraft}
            onBlur={commitTitle}
            placeholder="Block title"
            placeholderTextColor={colors.textMuted}
            autoFocus
            returnKeyType="done"
            onSubmitEditing={handleClose}
          />
          <Text style={styles.timeRange}>
            {formatClock(block.startMinutes)} – {formatClock(block.endMinutes)}
          </Text>
          <Text style={styles.hint}>Drag the block's edges to change these times.</Text>

          <View style={styles.actions}>
            <Pressable style={[styles.button, styles.deleteButton]} onPress={handleDelete}>
              <Text style={styles.deleteButtonText}>Delete</Text>
            </Pressable>
            <Pressable style={[styles.button, styles.doneButton]} onPress={handleClose}>
              <Text style={styles.doneButtonText}>Done</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlay,
  },
  sheetWrapper: {
    justifyContent: 'flex-end',
    flex: 1,
  },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginBottom: spacing.sm,
  },
  titleInput: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    paddingVertical: spacing.xs,
  },
  timeRange: {
    fontSize: 15,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  hint: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    marginTop: spacing.lg,
  },
  button: {
    flex: 1,
    paddingVertical: spacing.sm + 2,
    borderRadius: radii.md,
    alignItems: 'center',
  },
  deleteButton: {
    backgroundColor: colors.conflictSurface,
    marginRight: spacing.sm,
  },
  deleteButtonText: {
    color: colors.conflict,
    fontWeight: '600',
  },
  doneButton: {
    backgroundColor: colors.accent,
  },
  doneButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

export default BlockEditorSheet;
