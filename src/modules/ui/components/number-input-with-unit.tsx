"use client";

import type * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/modules/ui/components/input-group";
import { cn } from "@/modules/ui/lib/utils";

export interface NumberInputWithUnitProps {
  value: number;
  onChange: (value: number) => void;
  unit: string;
  min?: number;
  max?: number;
  step?: string;
  decimals?: number;
}

export function NumberInputWithUnit({
  value,
  onChange,
  unit,
  min = 0,
  max,
  step = "1",
  decimals = 2,
}: NumberInputWithUnitProps) {
  const [display, setDisplay] = useState(String(value));
  const [invalid, setInvalid] = useState(false);
  const isEditing = useRef(false);

  useEffect(() => {
    if (!isEditing.current) {
      setDisplay(String(value));
      setInvalid(false);
    }
  }, [value]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value;
      isEditing.current = true;
      setDisplay(raw);
      setInvalid(false);

      if (raw === "" || raw === "-" || raw === ".") return;

      const num = parseFloat(raw);
      if (Number.isNaN(num)) {
        setInvalid(true);
        return;
      }

      const decimalPart = raw.split(".")[1];
      if (decimalPart && decimalPart.length > decimals) {
        setInvalid(true);
        return;
      }

      if (num < min || (max !== undefined && num > max)) {
        setInvalid(true);
        return;
      }
      onChange(num);
    },
    [decimals, max, min, onChange],
  );

  const handleBlur = useCallback(() => {
    isEditing.current = false;
    if (display === "" || Number.isNaN(parseFloat(display))) {
      setDisplay(String(min));
      onChange(min);
      setInvalid(false);
      return;
    }
    const num = parseFloat(display);
    const clamped =
      max !== undefined
        ? Math.min(Math.max(num, min), max)
        : Math.max(num, min);
    setDisplay(String(clamped));
    onChange(clamped);
    setInvalid(false);
  }, [display, max, min, onChange]);

  const handleFocus = useCallback(() => {
    isEditing.current = true;
    setDisplay(String(value));
  }, [value]);

  return (
    <InputGroup
      className={cn(
        "h-9 rounded-none border-border bg-input transition-colors",
        invalid && "border-destructive",
      )}
    >
      <InputGroupInput
        type="number"
        step={step}
        value={display}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        aria-invalid={invalid || undefined}
        className="h-full text-[13px] font-mono tabular-nums"
      />
      <InputGroupAddon
        align="inline-end"
        className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
      >
        {unit}
      </InputGroupAddon>
    </InputGroup>
  );
}
