"use client";

import { cn } from "@/lib/utils";
import type { ResumeTemplate } from "@/types";

const TEMPLATES: { id: ResumeTemplate; label: string }[] = [
  { id: "modern", label: "Modern" },
  { id: "corporate", label: "Corporate" },
  { id: "minimal", label: "Minimal" },
  { id: "creative", label: "Creative" },
];

export function TemplatePicker({
  value,
  onChange,
}: {
  value: ResumeTemplate;
  onChange: (template: ResumeTemplate) => void;
}) {
  return (
    <div className="flex rounded-md border bg-muted/30 p-0.5">
      {TEMPLATES.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => onChange(t.id)}
          className={cn(
            "rounded px-2 py-1 text-xs transition",
            value === t.id
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
