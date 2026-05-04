"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PRESETS } from "../consts/overtime-presets";
import type { ConfigStore } from "../types/store-types";

export const useConfigStore = create<ConfigStore>()(
  persist(
    (set) => ({
      country: "CO",
      baseSalary: 0,
      ...(() => {
        const preset = PRESETS.CO(new Date());
        return {
          surcharges: preset.surcharges,
          schedule: preset.schedule,
          currency: preset.currency,
        };
      })(),

      setCountry: (country) => set({ country }),
      setSalary: (salary) => set({ baseSalary: salary }),
      setCurrency: (currency) => set({ country: "custom", currency }),

      setSurcharge: (key, value) =>
        set((state) => ({
          country: "custom",
          surcharges: { ...state.surcharges, [key]: value },
        })),

      setSchedule: (key, value) =>
        set((state) => ({
          country: "custom",
          schedule: { ...state.schedule, [key]: value },
        })),

      resetToPreset: (country, date = new Date()) => {
        if (country === "custom") return;
        const preset = PRESETS[country](date);
        set({
          country,
          surcharges: preset.surcharges,
          schedule: preset.schedule,
          currency: preset.currency,
        });
      },
    }),
    {
      name: "overtime-config",
      version: 2,
    },
  ),
);
