import {
  DAY_END_MIN,
  DAY_START_MIN,
  HOUR_HEIGHT,
  MIN_DURATION_MINUTES,
  SLOT_MINUTES,
} from '../constants';

const PX_PER_MIN = HOUR_HEIGHT / 60;

export function minutesToY(minutes: number): number {
  'worklet';
  return (minutes - DAY_START_MIN) * PX_PER_MIN;
}

export function yToMinutes(y: number): number {
  'worklet';
  return DAY_START_MIN + y / PX_PER_MIN;
}

export function snapMinutes(minutes: number): number {
  'worklet';
  return Math.round(minutes / SLOT_MINUTES) * SLOT_MINUTES;
}

export function durationToPx(minutes: number): number {
  'worklet';
  return minutes * PX_PER_MIN;
}

export function clampBlockToDay(
  startMinutes: number,
  endMinutes: number,
): {startMinutes: number; endMinutes: number} {
  'worklet';
  const duration = Math.max(endMinutes - startMinutes, MIN_DURATION_MINUTES);
  let start = startMinutes;
  let end = start + duration;

  if (start < DAY_START_MIN) {
    start = DAY_START_MIN;
    end = start + duration;
  }
  if (end > DAY_END_MIN) {
    end = DAY_END_MIN;
    start = Math.max(DAY_START_MIN, end - duration);
  }

  return {startMinutes: start, endMinutes: end};
}

export function formatClock(minutes: number): string {
  const normalized = ((minutes % 1440) + 1440) % 1440;
  const hour24 = Math.floor(normalized / 60);
  const minute = normalized % 60;
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const minuteStr = minute.toString().padStart(2, '0');
  return `${hour12}:${minuteStr} ${period}`;
}

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}
