"use client";

import { useLocale } from "next-intl";
import { useCallback } from "react";
import { usePathname, useRouter } from "@/i18n/lib/navigation";
import { routing } from "@/i18n/lib/routing";

function capitalize(str: string): string {
  return str.charAt(0).toLocaleUpperCase() + str.slice(1);
}

function getLocaleLabel(locale: string, displayLocale: string): string {
  const displayNames = new Intl.DisplayNames([displayLocale], {
    type: "language",
  });
  const name = displayNames.of(locale) ?? locale.toLocaleUpperCase();
  return capitalize(name);
}

export function useLocaleSwitch() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = useCallback(
    (next: string) => {
      if (next !== locale) {
        router.replace(pathname, { locale: next });
      }
    },
    [locale, router, pathname],
  );

  const localeOptions = routing.locales.map((l) => {
    const nativeName = getLocaleLabel(l, l);
    const currentName = getLocaleLabel(l, locale);

    const label =
      nativeName.toLowerCase() === currentName.toLowerCase()
        ? nativeName
        : `${nativeName} (${currentName})`;

    return { value: l, label, nativeName, currentName };
  });

  return {
    currentLocale: locale,
    locales: routing.locales,
    localeOptions,
    switchLocale,
  };
}
