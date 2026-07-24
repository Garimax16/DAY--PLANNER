import {TimeBlock} from '../types';

const rangesOverlap = (a: TimeBlock, b: TimeBlock): boolean =>
  a.startMinutes < b.endMinutes && b.startMinutes < a.endMinutes;

export function getConflictingIds(blocks: TimeBlock[]): Set<string> {
  const conflicting = new Set<string>();
  for (let i = 0; i < blocks.length; i++) {
    for (let j = i + 1; j < blocks.length; j++) {
      if (rangesOverlap(blocks[i], blocks[j])) {
        conflicting.add(blocks[i].id);
        conflicting.add(blocks[j].id);
      }
    }
  }
  return conflicting;
}

export function getBookedMinutes(blocks: TimeBlock[]): number {
  if (blocks.length === 0) return 0;

  const sorted = [...blocks].sort((a, b) => a.startMinutes - b.startMinutes);
  let total = 0;
  let mergedStart = sorted[0].startMinutes;
  let mergedEnd = sorted[0].endMinutes;

  for (let i = 1; i < sorted.length; i++) {
    const block = sorted[i];
    if (block.startMinutes <= mergedEnd) {
      mergedEnd = Math.max(mergedEnd, block.endMinutes);
    } else {
      total += mergedEnd - mergedStart;
      mergedStart = block.startMinutes;
      mergedEnd = block.endMinutes;
    }
  }
  total += mergedEnd - mergedStart;

  return total;
}
