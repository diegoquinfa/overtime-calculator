"use client";

import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useConfigStore } from "@/modules/overtime/stores/config-store";
import type { Country } from "@/modules/overtime/types/store-types";
import { Button } from "@/modules/ui/components/button";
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

const COUNTRIES: { code: Country; name: string; flag: string }[] = [
  { code: "CO", name: "Colombia", flag: "fi-co" },
];

export const CountrySelector = () => {
  const t = useTranslations("common");
  const country = useConfigStore((s) => s.country);
  const resetToPreset = useConfigStore((s) => s.resetToPreset);
  const [open, setOpen] = useState(false);

  const selected = COUNTRIES.find((c) => c.code === country) ?? COUNTRIES[0];

  const handleSelect = (code: Country) => {
    if (code === "custom") return;
    resetToPreset(code);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            className="gap-2 rounded-none border-border bg-input hover:bg-secondary"
          >
            <span className={cn("fi", selected.flag)} />
            <span className="text-[13px]">{selected.name}</span>
            <ChevronDown
              className="h-3.5 w-3.5 text-muted-foreground"
              strokeWidth={1.5}
            />
          </Button>
        }
      />
      <PopoverContent
        className="w-55 rounded-none border-border bg-popover p-0"
        align="end"
      >
        <Command className="rounded-none bg-transparent">
          <CommandInput
            placeholder={t("countrySelector.placeholder")}
            className="h-9"
          />
          <CommandList>
            <CommandEmpty>{t("countrySelector.empty")}</CommandEmpty>
            <CommandGroup>
              {COUNTRIES.map((c) => (
                <CommandItem
                  key={c.code}
                  value={c.name}
                  onSelect={() => handleSelect(c.code)}
                  className="rounded-none"
                >
                  <span className={cn("fi", c.flag)} />
                  <span className="ml-2 text-[13px]">{c.name}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
