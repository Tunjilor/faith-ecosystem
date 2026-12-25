// src/app/tools/tithe/CurrencySelect.tsx
"use client";

import { CURRENCIES } from "@/lib/currencies";

type Props = {
  id: string;
  value: string;
  onChange: (code: string) => void;
  className: string;
};

export default function CurrencySelect({ id, value, onChange, className }: Props) {
  return (
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={className}>
      {CURRENCIES.map((c) => (
        <option key={c.code} value={c.code}>
          {c.name} ({c.code})
        </option>
      ))}
    </select>
  );
}
