"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { formatCurrency } from "@/modules/shared/utils/formatCurrency";
import { Input } from "@/modules/ui/components/input";

interface CurrencyInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "onChange" | "value"
  > {
  value: number;
  onChange: (value: number) => void;
  currency: string;
  min?: number;
  max?: number;
}

export function CurrencyInput({
  value,
  onChange,
  currency,
  min = 0,
  max,
  placeholder = "0",
  className,
}: CurrencyInputProps) {
  const [display, setDisplay] = useState("");
  const [, setIsEditing] = useState(false);
  const isEditingRef = useRef(false);

  useEffect(() => {
    if (!isEditingRef.current) {
      setDisplay(value > 0 ? formatCurrency(value, currency) : "");
    }
  }, [value, currency]);

  const handleFocus = useCallback(() => {
    isEditingRef.current = true;
    setIsEditing(true);
    setDisplay(value > 0 ? String(value) : "");
  }, [value]);

  const handleBlur = useCallback(() => {
    isEditingRef.current = false;
    setIsEditing(false);

    const digits = display.replace(/\D/g, "");
    if (!digits) {
      setDisplay("");
      onChange(min);
      return;
    }

    const num = parseInt(digits, 10);
    const clamped =
      max !== undefined
        ? Math.min(Math.max(num, min), max)
        : Math.max(num, min);

    onChange(clamped);
    setDisplay(clamped > 0 ? formatCurrency(clamped, currency) : "");
  }, [display, max, min, onChange, currency]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value;
      setDisplay(raw);

      const digits = raw.replace(/\D/g, "");
      if (digits) {
        onChange(parseInt(digits, 10));
      } else if (raw === "") {
        onChange(min);
      }
    },
    [onChange, min],
  );

  return (
    <Input
      inputMode="numeric"
      value={display}
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
      placeholder={placeholder}
      className={className}
    />
  );
}
