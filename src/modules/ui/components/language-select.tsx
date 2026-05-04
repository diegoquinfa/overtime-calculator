"use client";

import { Globe } from "lucide-react";
import { useLocaleSwitch } from "@/i18n/hooks/use-locale-switch";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/ui/components/select";

export function LanguageSelect() {
  const { currentLocale, localeOptions, switchLocale } = useLocaleSwitch();

  const current = localeOptions.find((o) => o.value === currentLocale);

  return (
    <Select value={currentLocale} onValueChange={(v) => v && switchLocale(v)}>
      <SelectTrigger
        size="sm"
        aria-label={`Idioma actual: ${current?.nativeName}. Cambiar idioma`}
        className="gap-1.5 rounded-none border-border bg-input hover:bg-secondary data-[size=sm]:h-8 data-[size=sm]:px-2.5"
      >
        <SelectValue>
          <Globe className="size-3.5" aria-hidden="true" />
          <span className="text-[12px] font-medium">
            {currentLocale.toUpperCase()}
          </span>
        </SelectValue>
      </SelectTrigger>

      <SelectContent className="rounded-none border-border">
        <SelectGroup>
          {localeOptions.map(({ value, label }) => (
            <SelectItem key={value} value={value} className="rounded-none">
              <span className="text-[13px]">{label}</span>
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
