export type TimeBlock = {
  id: string;
  title: string;
  /** Minutes from midnight, e.g. 6:00 AM = 360. */
  startMinutes: number;
  /** Minutes from midnight. Always > startMinutes. */
  endMinutes: number;
  color: string;
};
