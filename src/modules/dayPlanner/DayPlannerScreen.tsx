import React, {useMemo, useState} from 'react';
import {StatusBar, StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {colors, spacing} from '@constants/theme';

import BlockEditorSheet from './components/BlockEditorSheet';
import SummaryBar from './components/SummaryBar';
import Timeline from './components/Timeline';
import UndoSnackbar from './components/UndoSnackbar';
import {DEFAULT_DURATION_MINUTES, MIN_DURATION_MINUTES} from './constants';
import {usePlannerStore} from './store/plannerStore';
import {TimeBlock} from './types';
import {clampBlockToDay, snapMinutes} from './utils/time';
import {getBookedMinutes, getConflictingIds} from './utils/overlap';

const DayPlannerScreen = () => {
  const blocks = usePlannerStore(state => state.blocks);
  const addBlock = usePlannerStore(state => state.addBlock);
  const updateBlockTimes = usePlannerStore(state => state.updateBlockTimes);
  const updateBlockTitle = usePlannerStore(state => state.updateBlockTitle);
  const removeBlock = usePlannerStore(state => state.removeBlock);
  const restoreBlock = usePlannerStore(state => state.restoreBlock);

  const [editingBlockId, setEditingBlockId] = useState<string | null>(null);
  const [deletedBlock, setDeletedBlock] = useState<TimeBlock | null>(null);

  const conflictingIds = useMemo(() => getConflictingIds(blocks), [blocks]);
  const bookedMinutes = useMemo(() => getBookedMinutes(blocks), [blocks]);
  const editingBlock = blocks.find(block => block.id === editingBlockId) ?? null;

  const handleCreateBlock = (tappedMinutes: number) => {
    const overlapsExisting = blocks.some(
      block => tappedMinutes >= block.startMinutes && tappedMinutes < block.endMinutes,
    );
    if (overlapsExisting) return;

    const start = snapMinutes(tappedMinutes);
    const {startMinutes, endMinutes} = clampBlockToDay(start, start + DEFAULT_DURATION_MINUTES);
    const created = addBlock(startMinutes, endMinutes);
    setEditingBlockId(created.id);

  };

  const handleCommitTimes = (id: string, startMinutes: number, endMinutes: number) => {
    const duration = Math.max(endMinutes - startMinutes, MIN_DURATION_MINUTES);
    const clamped = clampBlockToDay(startMinutes, startMinutes + duration);
    updateBlockTimes(id, clamped.startMinutes, clamped.endMinutes);
  };

  const handleDeleteBlock = (id: string) => {
    const block = blocks.find(b => b.id === id) ?? null;
    removeBlock(id);
    setDeletedBlock(block);
  };

  const handleUndoDelete = () => {
    if (deletedBlock) {
      restoreBlock(deletedBlock);
    }
    setDeletedBlock(null);
  };
  

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Today</Text>
      </View>

      <SummaryBar bookedMinutes={bookedMinutes} conflictCount={conflictingIds.size} />

      <Timeline
        blocks={blocks}
        conflictingIds={conflictingIds}
        onCreateBlock={handleCreateBlock}
        onCommitTimes={handleCommitTimes}
        onPressBlock={setEditingBlockId}
      />

      <BlockEditorSheet
        block={editingBlock}
        onClose={() => setEditingBlockId(null)}
        onChangeTitle={updateBlockTitle}
        onDelete={handleDeleteBlock}
      />

      <UndoSnackbar
        visible={deletedBlock !== null}
        onUndo={handleUndoDelete}
        onDismiss={() => setDeletedBlock(null)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});

export default DayPlannerScreen;
