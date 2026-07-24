import AsyncStorage from '@react-native-async-storage/async-storage';
import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';

import {pickBlockColor} from '../constants';
import {TimeBlock} from '../types';
import {generateId} from '../utils/id';

type PlannerState = {
  blocks: TimeBlock[];
  addBlock: (startMinutes: number, endMinutes: number) => TimeBlock;
  updateBlockTimes: (id: string, startMinutes: number, endMinutes: number) => void;
  updateBlockTitle: (id: string, title: string) => void;
  removeBlock: (id: string) => void;
  restoreBlock: (block: TimeBlock) => void;
};

export const usePlannerStore = create<PlannerState>()(
  persist(
    (set, get) => ({
      blocks: [],

      addBlock: (startMinutes, endMinutes) => {
        const block: TimeBlock = {
          id: generateId(),
          title: '',
          startMinutes,
          endMinutes,
          color: pickBlockColor(get().blocks.length),
        };
        set(state => ({blocks: [...state.blocks, block]}));
        return block;
      },

      updateBlockTimes: (id, startMinutes, endMinutes) => {
        set(state => ({
          blocks: state.blocks.map(block =>
            block.id === id ? {...block, startMinutes, endMinutes} : block,
          ),
        }));
      },

      updateBlockTitle: (id, title) => {
        set(state => ({
          blocks: state.blocks.map(block =>
            block.id === id ? {...block, title} : block,
          ),
        }));
      },

      removeBlock: id => {
        set(state => ({blocks: state.blocks.filter(block => block.id !== id)}));
      },

      restoreBlock: block => {
        set(state => ({blocks: [...state.blocks, block]}));
      },
    }),
    {
      name: 'day-planner-blocks',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({blocks: state.blocks}),
    },
  ),
);
