import type { ScheduleConfig, SurchargesConfig } from "../types/store-types";

interface Preset {
  surcharges: SurchargesConfig;
  schedule: ScheduleConfig;
  currency: string;
  meta?: {
    country: string;
    law: string;
    effectiveFrom: string;
    notes?: string;
  };
}

// ─── Colombia ────────────────────────────────────────────────────────────────

// Effective from Dec 25, 2025 through Jun 30, 2026
const CO_MAY_2026: Preset = {
  surcharges: {
    ordinary: 0.0,
    nighttime: 0.35,
    overtimeDaytime: 0.25,
    overtimeNighttime: 0.75,
    sunday: 0.8,
    sundayNighttime: 1.15,
    overtimeSunday: 1.0,
    overtimeSundayNighttime: 1.55,
  },
  schedule: {
    daytimeStart: "06:00",
    daytimeEnd: "19:00",
    breakMinutes: 60,
    dailyHours: 8,
    weeklyHours: 44,
    monthlyHours: 220,
  },
  currency: "COP",
  meta: {
    country: "Colombia",
    law: "Ley 2466 de 2025 · Ley 2101 de 2021",
    effectiveFrom: "2025-12-25",
    notes: "44h/week (40h L-V + 4h S). Sunday 80%. Night 7pm-7am.",
  },
};

// Effective from Jul 1, 2026 through Jul 14, 2026
// Only Sunday surcharge changes (Law 2466), 44h work week still in effect
const CO_POST_JUL01_2026: Preset = {
  surcharges: {
    ...CO_MAY_2026.surcharges,
    sunday: 0.9,
    sundayNighttime: 1.25,
    overtimeSundayNighttime: 1.65,
  },
  schedule: {
    ...CO_MAY_2026.schedule,
  },
  currency: "COP",
  meta: {
    country: "Colombia",
    law: "Ley 2466 de 2025 · Ley 2101 de 2021",
    effectiveFrom: "2026-07-01",
    notes:
      "Sunday surcharge increases to 90% (Law 2466). 44h week until Jul 15.",
  },
};

// Effective from Jul 15, 2026 onward
// Sunday at 90% + reduced work week to 42h (Law 2101)
const CO_POST_JUL15_2026: Preset = {
  surcharges: {
    ...CO_POST_JUL01_2026.surcharges,
  },
  schedule: {
    ...CO_MAY_2026.schedule,
    dailyHours: 7,
    weeklyHours: 42,
    monthlyHours: 210,
  },
  currency: "COP",
  meta: {
    country: "Colombia",
    law: "Ley 2466 de 2025 · Ley 2101 de 2021",
    effectiveFrom: "2026-07-15",
    notes: "Reduced work week to 42h (Law 2101). Sunday at 90%.",
  },
};

// Key dates — separated by law
const SURCHARGES_CHANGE_DATE = new Date("2026-07-01T00:00:00"); // Law 2466
const SHIFT_CHANGE_DATE = new Date("2026-07-15T00:00:00"); // Law 2101

// ─── Exports ──────────────────────────────────────────────────────────────────

export const PRESETS = {
  CO: (date: Date): Preset => {
    if (date < SURCHARGES_CHANGE_DATE) return CO_MAY_2026;
    if (date < SHIFT_CHANGE_DATE) return CO_POST_JUL01_2026;
    return CO_POST_JUL15_2026;
  },
};
