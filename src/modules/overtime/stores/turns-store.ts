"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type DayType = "auto" | "ordinary" | "sunday" | "holiday";

export interface Turn {
  id: number;
  date: string;
  start: string;
  end: string;
  dayType: DayType;
  /** Lunch/break duration for this turn (minutes). Default from config. */
  breakMinutes: number;
}

interface TurnsStore {
  turns: Turn[];
  addTurn: () => void;
  removeTurn: (id: number) => void;
  updateTurn: (id: number, field: keyof Turn, value: string | number) => void;
}

let nextId = 1;

export const useTurnsStore = create<TurnsStore>()(
  persist(
    (set) => ({
      turns: [
        {
          id: nextId++,
          date: "",
          start: "08:00",
          end: "17:00",
          dayType: "auto",
          breakMinutes: 60,
        },
      ],

      addTurn: () =>
        set((state) => ({
          turns: [
            ...state.turns,
            {
              id: nextId++,
              date: "",
              start: "08:00",
              end: "17:00",
              dayType: "auto",
              breakMinutes: 60,
            },
          ],
        })),

      removeTurn: (id) =>
        set((state) => ({
          turns: state.turns.filter((t) => t.id !== id),
        })),

      updateTurn: (id, field, value) =>
        set((state) => ({
          turns: state.turns.map((t) =>
            t.id === id ? { ...t, [field]: value } : t,
          ),
        })),
    }),
    { name: "overtime-turns", version: 3 },
  ),
);
