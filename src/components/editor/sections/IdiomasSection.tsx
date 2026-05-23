"use client";

import { Plus, X } from "lucide-react";
import type { LanguageItem } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const LEVELS = ["Basico", "Intermediario", "Avancado", "Nativo"] as const;

function newLanguage(): LanguageItem {
  return { id: crypto.randomUUID(), language: "", level: "" };
}

export function IdiomasSection({
  data,
  onChange,
}: {
  data: LanguageItem[];
  onChange: (data: LanguageItem[]) => void;
}) {
  function update(id: string, patch: Partial<LanguageItem>) {
    onChange(data.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }
  function remove(id: string) {
    onChange(data.filter((l) => l.id !== id));
  }
  return (
    <div className="space-y-3">
      {data.map((item) => (
        <div
          key={item.id}
          className="grid items-end gap-3 rounded-lg border p-4 md:grid-cols-[1fr_200px_auto]"
        >
          <div className="space-y-1.5">
            <Label>Idioma</Label>
            <Input
              value={item.language}
              onChange={(e) => update(item.id, { language: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Nivel</Label>
            <Select
              value={item.level ? String(item.level) : undefined}
              onValueChange={(v) => update(item.id, { level: v ?? "" })}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                {LEVELS.map((l) => (
                  <SelectItem key={l} value={l}>
                    {l}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => remove(item.id)}
            aria-label="Remover"
          >
            <X className="size-4" />
          </Button>
        </div>
      ))}
      <Button variant="outline" onClick={() => onChange([...data, newLanguage()])}>
        <Plus className="size-4" />
        Adicionar idioma
      </Button>
    </div>
  );
}
