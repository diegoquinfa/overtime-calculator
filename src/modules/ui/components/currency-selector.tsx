"use client";

import cc from "currency-codes";
import i18nIsoCountries from "i18n-iso-countries";
import enCountries from "i18n-iso-countries/langs/en.json";
import esCountries from "i18n-iso-countries/langs/es.json";
import { Check, ChevronsUpDown } from "lucide-react";
import { useLocale } from "next-intl";
import { useMemo, useState } from "react";
import { POPULAR_CURRENCIES } from "@/modules/shared/consts/popular-currencies";
import { SUPPORTED_COUNTRIES } from "@/modules/shared/consts/supported-countries";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/modules/ui/components/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/modules/ui/components/popover";
import { cn } from "@/modules/ui/lib/utils";

i18nIsoCountries.registerLocale(enCountries);
i18nIsoCountries.registerLocale(esCountries);

function normalizeCountryName(name: string): string {
  return name
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function FlagIcon({ countryCode }: { countryCode: string }) {
  return <span className={`fi fi-${countryCode.toLocaleLowerCase()}`} />;
}

export interface CurrencySelectorProps {
  value: string;
  onChange: (code: string) => void;
}

export function CurrencySelector({ value, onChange }: CurrencySelectorProps) {
  const [open, setOpen] = useState(false);
  const locale = useLocale();

  const currencies = useMemo(() => {
    const display = new Intl.DisplayNames([locale], { type: "currency" });
    return POPULAR_CURRENCIES.map((code) =>
      buildCurrencyEntry(code, locale, display),
    );
  }, [locale]);

  const selected = useMemo(() => {
    const display = new Intl.DisplayNames([locale], { type: "currency" });
    return buildCurrencyEntry(value, locale, display);
  }, [value, locale]);

  const placeholder =
    locale === "es" ? "Buscar moneda..." : "Search currency...";
  const emptyText =
    locale === "es" ? "Moneda no encontrada." : "Currency not found.";
  const selectText = locale === "es" ? "Seleccionar" : "Select";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <button
            type="button"
            role="combobox"
            aria-expanded={open}
            className="flex h-9 w-full items-center justify-between rounded-none border border-border bg-input px-3 text-[13px] font-mono tabular-nums transition-colors hover:bg-input/80"
          >
            <span className="flex items-center gap-2">
              {selected.countryCode && (
                <FlagIcon countryCode={selected.countryCode} />
              )}
              <span>{value || selectText}</span>
            </span>
            <ChevronsUpDown
              className="ml-2 h-4 w-4 shrink-0 opacity-50"
              strokeWidth={1.5}
            />
          </button>
        }
      />
      <PopoverContent className="w-[320px] p-0" align="start">
        <Command
          className="rounded-none"
          filter={(content, search) => {
            if (content.toLowerCase().includes(search.toLowerCase())) return 1;
            return 0;
          }}
        >
          <CommandInput placeholder={placeholder} className="h-9" />
          <CommandEmpty>{emptyText}</CommandEmpty>
          <CommandList>
            <CommandGroup>
              {currencies.map((currency) => (
                <CommandItem
                  key={currency.code}
                  value={`${currency.code} ${currency.name} ${currency.countryName ?? ""}`}
                  onSelect={() => {
                    onChange(currency.code);
                    setOpen(false);
                  }}
                >
                  {currency.countryCode && (
                    <FlagIcon countryCode={currency.countryCode} />
                  )}
                  <span className="ml-2 font-mono">{currency.code}</span>
                  <span className="ml-1 truncate text-muted-foreground">
                    {currency.name}
                  </span>
                  <Check
                    className={cn(
                      "ml-auto h-4 w-4 shrink-0",
                      currency.code === value ? "opacity-100" : "opacity-0",
                    )}
                    strokeWidth={1.5}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

interface CurrencyEntry {
  code: string;
  name: string;
  countryCode: string | null;
  countryName: string | null;
}

function buildCurrencyEntry(
  code: string,
  locale: string,
  display: Intl.DisplayNames,
): CurrencyEntry {
  const info = cc.code(code);
  const countryNameRaw = info?.countries[0] ?? null;

  let countryCode: string | null = null;
  let countryName: string | null = null;

  if (countryNameRaw) {
    const normalized = normalizeCountryName(countryNameRaw);
    countryCode = i18nIsoCountries.getAlpha2Code(normalized, "en") ?? null;

    if (countryCode) {
      const supported =
        SUPPORTED_COUNTRIES[
          countryCode.toLowerCase() as keyof typeof SUPPORTED_COUNTRIES
        ];
      countryName = supported?.[locale as "es" | "en"] ?? normalized;
    } else {
      countryName = normalized;
    }
  }

  return {
    code,
    name: display.of(code) ?? code,
    countryCode,
    countryName,
  };
}
