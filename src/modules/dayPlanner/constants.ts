/** The planner covers 6:00 AM to 10:00 PM, expressed as minutes from midnight. */
export const DAY_START_MIN = 6 * 60;
export const DAY_END_MIN = 22 * 60;
export const DAY_TOTAL_MIN = DAY_END_MIN - DAY_START_MIN;

/** Every drag/resize snaps to this grid. */
export const SLOT_MINUTES = 15;
export const MIN_DURATION_MINUTES = 15;
export const DEFAULT_DURATION_MINUTES = 60;

/** Pixels per hour of timeline height. Also drives PX_PER_MIN in utils/time.ts. */
export const HOUR_HEIGHT = 80;

/** Total scrollable content height for the full 6AM–10PM timeline. */
export const TIMELINE_HEIGHT = (DAY_TOTAL_MIN / 60) * HOUR_HEIGHT;

export const BLOCK_COLORS = [
  '#4C6FFF',
  '#20A4A0',
  '#F2994A',
  '#BB6BD9',
  '#EB5757',
  '#219653',
];

export const pickBlockColor = (index: number): string =>
  BLOCK_COLORS[index % BLOCK_COLORS.length];

/** Left gutter reserved for hour labels; blocks and gridlines start after it. */
export const RULER_WIDTH = 56;
export const BLOCK_HORIZONTAL_INSET = 8;
export const RESIZE_HANDLE_HEIGHT = 10;
