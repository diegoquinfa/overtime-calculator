export type SegmentType =
  | "ordinary"
  | "nighttime"
  | "overtimeDaytime"
  | "overtimeNighttime"
  | "sunday"
  | "sundayNighttime"
  | "overtimeSunday"
  | "overtimeSundayNighttime";

export interface SurchargesMap extends Record<SegmentType, number> {}

export interface Segment {
  date: string;
  start: string;
  end: string;
  type: SegmentType;
  hours: number;
  surcharge: number;
  value: number;
}

export interface SummaryMetrics {
  totalHours: number;
  extraHours: number;
  nightHours: number;
  totalValue: number;
  hoursByType: Record<string, number>;
  valueByType: Record<string, number>;
}

export interface CalcInput {
  date: string;
  start: string;
  end: string;
  isSpecialDay: boolean;
  isSaturday: boolean;
  hourlyRate: number;
  daytimeStartMinutes: number;
  daytimeEndMinutes: number;
  breakMinutes: number;
  dailyHours: number;
  weeklyHours: number;
  /** Net minutes already worked on this date (from previous turns). */
  alreadyWorkedMinutes: number;
  /** Ordinary hours accumulated so far in this week (Mon-Fri). */
  weeklyAccumulatedHours: number;
  surcharges: SurchargesMap;
}
