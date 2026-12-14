"use client";

import { useId, useState } from "react";
import { Textarea } from "@/components/ui/textarea";

export function CounterTextarea({ max, label }: { max: number; label: string }) {
  const id = useId();
  const [value, setValue] = useState("");
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <Textarea
        id={id}
        value={value}
        maxLength={max}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Pourquoi cette position ? Catalyseurs, risques, horizon…"
        aria-describedby={`${id}-count`}
      />
      <p id={`${id}-count`} className="nums text-right text-xs text-muted-foreground">
        {value.length} / {max}
      </p>
    </div>
  );
}
