"use client";

import { format } from "date-fns";
import { enUS, es, type Locale } from "date-fns/locale";
import { CalendarDays } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { es as esDayPicker } from "react-day-picker/locale";
import { Calendar } from "@/modules/ui/components/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/modules/ui/components/popover";
import { cn } from "@/modules/ui/lib/utils";

const dateFnsLocales: Record<string, Locale> = {
  es,
  en: enUS,
};

const dayPickerLocales: Record<string, typeof esDayPicker> = {
  es: esDayPicker,
};

interface DatePickerProps {
  value: string;
  onChange: (date: string) => void;
  placeholder?: string;
}

function parseDate(dateStr: string): Date {
  return new Date(`${dateStr}T12:00:00`);
}

function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function DatePicker({ value, onChange, placeholder }: DatePickerProps) {
  const t = useTranslations("common");
  const [open, setOpen] = useState(false);
  const locale = useLocale();

  const selected = value ? parseDate(value) : undefined;

  const dfLocale = dateFnsLocales[locale];
  const dpLocale = dayPickerLocales[locale];

  const finalPlaceholder = placeholder ?? t("datePicker.placeholder");

  const label = selected
    ? format(selected, "EEE d/M", { locale: dfLocale })
    : finalPlaceholder;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <button
            type="button"
            className={cn(
              "flex h-9 w-full items-center justify-start gap-2 rounded-none border-border bg-input px-3 text-[13px] font-mono tabular-nums transition-colors hover:bg-input/80",
              !value && "text-muted-foreground",
            )}
          >
            <CalendarDays
              className="size-3.5 shrink-0 opacity-50"
              strokeWidth={1.5}
            />
            <span className="truncate">{label}</span>
          </button>
        }
      />
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={selected}
          locale={dpLocale}
          onSelect={(date) => {
            if (date) {
              onChange(formatDate(date));
            }
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
