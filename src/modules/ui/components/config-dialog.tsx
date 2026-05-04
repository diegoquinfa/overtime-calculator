"use client";

import { ArrowLeftRight, Settings } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { useConfigStore } from "@/modules/overtime/stores/config-store";
import type {
  ScheduleConfig,
  SurchargesConfig,
} from "@/modules/overtime/types/store-types";
import { formatCurrency } from "@/modules/shared/utils/formatCurrency";
import { Button } from "@/modules/ui/components/button";
import { CurrencyInput } from "@/modules/ui/components/currency-input";
import { CurrencySelector } from "@/modules/ui/components/currency-selector";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/modules/ui/components/dialog";
import { InfoTooltip } from "@/modules/ui/components/info-tooltip";
import { Input } from "@/modules/ui/components/input";
import { Label } from "@/modules/ui/components/label";
import { NumberInputWithUnit } from "@/modules/ui/components/number-input-with-unit";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/modules/ui/components/tabs";

const SURCHARGE_ORDER: (keyof SurchargesConfig)[] = [
  "ordinary",
  "nighttime",
  "overtimeDaytime",
  "overtimeNighttime",
  "sunday",
  "sundayNighttime",
  "overtimeSunday",
  "overtimeSundayNighttime",
];

const TIME_REGEX = /^([01]?\d|2[0-3]):([0-5]\d)$/;

const TimeInput = ({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
}) => {
  const [invalid, setInvalid] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (raw === "" || TIME_REGEX.test(raw)) {
      setInvalid(false);
      onChange(raw);
    } else if (!/^\d{0,2}:?\d{0,2}$/.test(raw.replace(":", ""))) {
      setInvalid(true);
    }
  };

  return (
    <Input
      type="time"
      value={value}
      onChange={handleChange}
      aria-invalid={invalid || undefined}
      aria-label={label}
      className="h-9 rounded-none border-border bg-input text-[13px] font-mono tabular-nums"
    />
  );
};

export const ConfigDialog = () => {
  const t = useTranslations("overtime");
  const [open, setOpen] = useState(false);

  const country = useConfigStore((s) => s.country);
  const schedule = useConfigStore((s) => s.schedule);
  const surcharges = useConfigStore((s) => s.surcharges);
  const baseSalary = useConfigStore((s) => s.baseSalary);
  const currency = useConfigStore((s) => s.currency);
  const setSchedule = useConfigStore((s) => s.setSchedule);
  const setSurcharge = useConfigStore((s) => s.setSurcharge);
  const setSalary = useConfigStore((s) => s.setSalary);
  const setCurrency = useConfigStore((s) => s.setCurrency);
  const resetToPreset = useConfigStore((s) => s.resetToPreset);

  const hourlyRate =
    schedule.monthlyHours > 0 ? baseSalary / schedule.monthlyHours : 0;

  const lastCountry = country === "custom" ? "CO" : country;
  const isCustom = country === "custom";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            className="rounded-none border-border bg-input text-muted-foreground hover:text-foreground"
          >
            <Settings className="h-4 w-4" strokeWidth={1.5} />
          </Button>
        }
      />
      <DialogContent className="max-w-md rounded-none border-border bg-popover">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-[15px] font-medium text-foreground">
              {t("config.title")}
            </DialogTitle>
            {isCustom && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => resetToPreset(lastCountry)}
                className="gap-1.5 rounded-none border-border bg-input text-[11px] font-medium uppercase tracking-wider text-muted-foreground hover:text-foreground"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                {t("config.restore", { country: lastCountry })}
              </Button>
            )}
          </div>
          <DialogDescription className="text-[12px] text-muted-foreground">
            {t("config.description")}
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="schedule">
          <TabsList
            variant="line"
            className="w-full rounded-none border-b border-border bg-transparent"
          >
            <TabsTrigger
              value="schedule"
              className="rounded-none data-active:border-b-border data-active:border-b-2 data-active:text-foreground"
            >
              {t("config.schedule")}
            </TabsTrigger>
            <TabsTrigger
              value="surcharges"
              className="rounded-none data-active:border-b-border data-active:border-b-2 data-active:text-foreground"
            >
              {t("config.surcharges")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="schedule" className="mt-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <Label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {t("config.scheduleLabels.daytimeStart")}
                  <InfoTooltip
                    content={t("config.tooltips.schedule.daytimeStart")}
                  />
                </Label>
                <TimeInput
                  value={schedule.daytimeStart}
                  onChange={(v) => setSchedule("daytimeStart", v)}
                  label={t("config.scheduleLabels.daytimeStart")}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {t("config.scheduleLabels.daytimeEnd")}
                  <InfoTooltip
                    content={t("config.tooltips.schedule.daytimeEnd")}
                  />
                </Label>
                <TimeInput
                  value={schedule.daytimeEnd}
                  onChange={(v) => setSchedule("daytimeEnd", v)}
                  label={t("config.scheduleLabels.daytimeEnd")}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {t("config.scheduleLabels.breakMinutes")}
                  <InfoTooltip
                    content={t("config.tooltips.schedule.breakMinutes")}
                  />
                </Label>
                <NumberInputWithUnit
                  value={schedule.breakMinutes}
                  onChange={(v) => setSchedule("breakMinutes", v)}
                  unit="min"
                  min={0}
                  max={480}
                  step="5"
                  decimals={0}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {t("config.scheduleLabels.weeklyHours")}
                  <InfoTooltip
                    content={t("config.tooltips.schedule.weeklyHours")}
                  />
                </Label>
                <NumberInputWithUnit
                  value={schedule.weeklyHours}
                  onChange={(v) => setSchedule("weeklyHours", v)}
                  unit="h"
                  min={0}
                  max={168}
                  step="1"
                  decimals={0}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {t("config.scheduleLabels.dailyHours")}
                  <InfoTooltip
                    content={t("config.tooltips.schedule.dailyHours")}
                  />
                </Label>
                <NumberInputWithUnit
                  value={schedule.dailyHours}
                  onChange={(v) => setSchedule("dailyHours", v)}
                  unit="h"
                  min={0}
                  max={24}
                  step="0.5"
                  decimals={1}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {t("config.scheduleLabels.monthlyHours")}
                  <InfoTooltip
                    content={t("config.tooltips.schedule.monthlyHours")}
                  />
                </Label>
                <NumberInputWithUnit
                  value={schedule.monthlyHours}
                  onChange={(v) => setSchedule("monthlyHours", v)}
                  unit="h"
                  min={0}
                  max={744}
                  step="1"
                  decimals={0}
                />
              </div>
              <div className="col-span-2 flex flex-col gap-1.5">
                <Label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {t("config.baseSalary")}
                  <InfoTooltip
                    content={t("config.tooltips.schedule.baseSalary")}
                  />
                </Label>
                <CurrencyInput
                  value={baseSalary}
                  onChange={setSalary}
                  currency={currency}
                  min={0}
                  className="h-9 rounded-none border-border bg-input text-[13px] font-mono tabular-nums w-full"
                />
              </div>
              <div className="col-span-2 flex flex-col gap-1.5">
                <Label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {t("config.currency")}
                  <InfoTooltip
                    content={t("config.tooltips.schedule.currency")}
                  />
                </Label>
                <CurrencySelector value={currency} onChange={setCurrency} />
              </div>
            </div>

            {hourlyRate > 0 && (
              <div className="mt-4 rounded-none border border-border bg-muted/30 px-3 py-2.5">
                <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {t("config.hourlyRate")}
                  <InfoTooltip
                    content={t("config.tooltips.schedule.hourlyRate")}
                  />
                </div>
                <div className="mt-0.5 text-[15px] font-mono tabular-nums text-foreground">
                  {formatCurrency(hourlyRate, currency)}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="surcharges" className="mt-4">
            <div className="grid grid-cols-2 gap-3">
              {SURCHARGE_ORDER.map((key) => (
                <div key={key} className="flex flex-col gap-1.5">
                  <Label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    {t(`config.surchargeLabels.${key}`)}
                    <InfoTooltip
                      content={t(`config.tooltips.surcharge.${key}`)}
                    />
                  </Label>
                  <NumberInputWithUnit
                    value={surcharges[key] * 100}
                    onChange={(v) => setSurcharge(key, v / 100)}
                    unit="%"
                    min={0}
                    max={500}
                    step="5"
                  />
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter className="rounded-none border-t border-border bg-muted/50 px-4 py-3">
          <p className="text-[11px] text-muted-foreground">
            {isCustom
              ? t("config.footerCustom", { country: lastCountry })
              : t("config.footerPreset", { country: lastCountry })}
          </p>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
