/**
 * Surcharge rates applied to different hour types.
 * Values represent the additional percentage above the base hourly rate.
 * E.g., 0.25 means 25% surcharge on top of the base salary.
 */
export interface SurchargesConfig {
  /** Regular daytime hours without any surcharge. Base rate = 0.00 */
  ordinary: number;

  /** Night shift surcharge (between daytimeEnd and daytimeStart). Rate: 0.35 */
  nighttime: number;

  /** Overtime during daytime hours. Rate: 0.25 */
  overtimeDaytime: number;

  /** Overtime during night hours. Rate: 0.75 */
  overtimeNighttime: number;

  /** Sunday or holiday surcharge (daytime). Rate: 0.80 */
  sunday: number;

  /** Sunday or holiday surcharge (nighttime). Rate: 1.15 */
  sundayNighttime: number;

  /** Overtime on Sundays or holidays (daytime). Rate: 1.00 */
  overtimeSunday: number;

  /** Overtime on Sundays or holidays (nighttime). Rate: 1.55 */
  overtimeSundayNighttime: number;
}

/**
 * Standard work schedule configuration.
 * Defines the ordinary working hours and shifts for calculating overtime.
 */
export interface ScheduleConfig {
  /** Start of legal daytime range (e.g., "06:00"). */
  daytimeStart: string;

  /** End of legal daytime range, night starts here (e.g., "19:00"). */
  daytimeEnd: string;

  /** Daily lunch/break duration in minutes. */
  breakMinutes: number;

  /** Max ordinary hours per day (L-V). Typically 8. */
  dailyHours: number;

  /** Max ordinary hours per week. Used to calculate Saturday limit. */
  weeklyHours: number;

  /** Ordinary hours worked per month. Used for hourly rate calculation. */
  monthlyHours: number;
}

/** Supported countries with preset surcharge values. */
export type Country = "CO" | "custom";

/**
 * Main configuration store for the overtime calculator.
 * Holds all settings related to country presets, salary, surcharges, and schedule.
 */
export interface ConfigStore {
  /** Selected country for loading preset surcharges and schedule. */
  country: Country;

  /** Base monthly salary used to calculate hourly rates. */
  baseSalary: number;

  /** ISO 4217 currency code for formatting. */
  currency: string;

  /** Surcharge rates by hour type. */
  surcharges: SurchargesConfig;

  /** Work schedule configuration. */
  schedule: ScheduleConfig;

  /** Updates the selected country and reloads its preset values. */
  setCountry: (country: ConfigStore["country"]) => void;

  /** Updates the base monthly salary. */
  setSalary: (salary: number) => void;

  /** Updates the currency code. */
  setCurrency: (currency: string) => void;

  /** Updates a specific surcharge rate by key. */
  setSurcharge: (key: keyof SurchargesConfig, value: number) => void;

  /** Updates a specific schedule setting by key. */
  setSchedule: (key: keyof ScheduleConfig, value: number | string) => void;

  /** Resets surcharges and schedule to the preset values of the given country. */
  resetToPreset: (country: ConfigStore["country"]) => void;
}
