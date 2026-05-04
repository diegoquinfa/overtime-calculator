"use client";

import { CalendarDays, Clock, Coffee, Plus, Tag, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { DayTypeSelect } from "@/modules/overtime/components/DayTypeSelect";
import { useTurnsStore } from "@/modules/overtime/stores/turns-store";
import { Button } from "@/modules/ui/components/button";
import { DatePicker } from "@/modules/ui/components/date-picker";
import { Input } from "@/modules/ui/components/input";

export function TurnsCard() {
  const t = useTranslations("overtime");
  const turns = useTurnsStore((s) => s.turns);
  const addTurn = useTurnsStore((s) => s.addTurn);
  const removeTurn = useTurnsStore((s) => s.removeTurn);
  const updateTurn = useTurnsStore((s) => s.updateTurn);

  return (
    <section className="bg-card p-5 md:p-6" aria-labelledby="turns-heading">
      <div className="mb-5 flex items-center justify-between">
        <h2 id="turns-heading" className="text-subheading">
          {t("turns.heading")}
        </h2>
        <Button onClick={addTurn}>
          <Plus data-icon="inline-start" />
          {t("turns.addTurn")}
        </Button>
      </div>

      <div className="mb-2 hidden grid-cols-[28px_1fr_1fr_1fr_auto_120px_auto] gap-3 px-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground md:grid">
        <span />
        <span className="flex items-center gap-1.5">
          <CalendarDays className="size-3" strokeWidth={1.5} />
          {t("turns.columns.date")}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="size-3" strokeWidth={1.5} />
          {t("turns.columns.start")}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="size-3" strokeWidth={1.5} />
          {t("turns.columns.end")}
        </span>
        <span className="flex items-center gap-1.5">
          <Coffee className="size-3" strokeWidth={1.5} />
          {t("turns.columns.break")}
        </span>
        <span className="flex items-center gap-1.5">
          <Tag className="size-3" strokeWidth={1.5} />
          {t("turns.columns.type")}
        </span>
        <span />
      </div>

      <div className="flex flex-col gap-3">
        {turns.map((turn, idx) => (
          <div
            key={turn.id}
            className="grid grid-cols-1 gap-3 rounded-lg bg-muted/30 p-3 md:grid-cols-[28px_1fr_1fr_1fr_auto_120px_auto] md:items-center md:bg-transparent md:px-2 md:py-0"
          >
            <div className="flex items-center gap-2 md:contents">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-[11px] font-medium text-muted-foreground md:hidden">
                {idx + 1}
              </span>
              <div className="hidden size-6 shrink-0 items-center justify-center rounded-full bg-muted text-[11px] font-medium text-muted-foreground md:flex">
                {idx + 1}
              </div>
              <DatePicker
                value={turn.date}
                onChange={(v) => updateTurn(turn.id, "date", v)}
              />
            </div>

            <div className="flex gap-2 md:contents">
              <div className="flex-1">
                <span className="mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground md:hidden">
                  <Clock className="inline size-3 mr-1" strokeWidth={1.5} />
                  {t("turns.columns.start")}
                </span>
                <Input
                  type="time"
                  value={turn.start}
                  onChange={(e) => updateTurn(turn.id, "start", e.target.value)}
                  className="h-11 w-full bg-input border-border text-[13px] font-mono tabular-nums md:h-9"
                />
              </div>
              <div className="flex-1">
                <span className="mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground md:hidden">
                  <Clock className="inline size-3 mr-1" strokeWidth={1.5} />
                  {t("turns.columns.end")}
                </span>
                <Input
                  type="time"
                  value={turn.end}
                  onChange={(e) => updateTurn(turn.id, "end", e.target.value)}
                  className="h-11 w-full border-border text-[13px] font-mono tabular-nums md:h-9"
                />
              </div>
            </div>

            <div className="md:contents">
              <span className="mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground md:hidden">
                <Coffee className="inline size-3 mr-1" strokeWidth={1.5} />
                {t("turns.columns.break")}
              </span>
              <Input
                type="number"
                value={turn.breakMinutes}
                onChange={(e) =>
                  updateTurn(
                    turn.id,
                    "breakMinutes",
                    Number(e.target.value) || 0,
                  )
                }
                min={0}
                max={480}
                className="h-11 w-full bg-input border-border text-[13px] font-mono tabular-nums md:h-9 px-1.5"
                aria-label={t("turns.columns.break")}
              />
            </div>

            <div className="flex items-center gap-2 md:contents">
              <span className="flex shrink-0 items-center gap-1 text-[11px] uppercase tracking-wider text-muted-foreground md:hidden">
                <Tag className="size-3" strokeWidth={1.5} />
              </span>
              <DayTypeSelect
                value={turn.dayType}
                date={turn.date}
                onChange={(v) => updateTurn(turn.id, "dayType", v)}
                className="flex-1"
              />
              <Button
                variant="outline"
                onClick={() => removeTurn(turn.id)}
                aria-label={t("turns.removeDay")}
                disabled={turns.length <= 1}
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-border bg-input text-text-tertiary hover:text-error hover:border-error transition-colors md:h-9 md:w-9"
              >
                <Trash2 className="h-4 w-4" strokeWidth={1.5} />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
