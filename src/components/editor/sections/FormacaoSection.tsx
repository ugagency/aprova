"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { EducationItem } from "@/types";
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

const DEGREES = [
  "Ensino Medio",
  "Tecnico",
  "Graduacao",
  "Pos-graduacao",
  "MBA",
  "Mestrado",
  "Doutorado",
] as const;

function newEducation(): EducationItem {
  return {
    id: crypto.randomUUID(),
    institution: "",
    degree: "",
    field: "",
    start: "",
    end: "",
  };
}

export function FormacaoSection({
  data,
  onChange,
}: {
  data: EducationItem[];
  onChange: (data: EducationItem[]) => void;
}) {
  function update(id: string, patch: Partial<EducationItem>) {
    onChange(data.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  }
  function remove(id: string) {
    onChange(data.filter((it) => it.id !== id));
  }

  return (
    <div className="space-y-4">
      {data.map((item) => (
        <FormacaoItem
          key={item.id}
          item={item}
          onUpdate={(p) => update(item.id, p)}
          onRemove={() => remove(item.id)}
        />
      ))}
      <Button variant="outline" onClick={() => onChange([...data, newEducation()])}>
        <Plus className="size-4" />
        Adicionar formacao
      </Button>
    </div>
  );
}

function FormacaoItem({
  item,
  onUpdate,
  onRemove,
}: {
  item: EducationItem;
  onUpdate: (patch: Partial<EducationItem>) => void;
  onRemove: () => void;
}) {
  const [confirm, setConfirm] = useState(false);
  return (
    <div className="space-y-3 rounded-lg border p-4">
      <div className="grid gap-3 md:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Instituicao</Label>
          <Input
            value={item.institution}
            onChange={(e) => onUpdate({ institution: e.target.value })}
          />
        </div>
        <div className="space-y-1.5">
          <Label>Grau</Label>
          <Select
            value={item.degree || undefined}
            onValueChange={(v) => onUpdate({ degree: v ?? "" })}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              {DEGREES.map((d) => (
                <SelectItem key={d} value={d}>
                  {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Curso / Area</Label>
          <Input
            value={item.field}
            onChange={(e) => onUpdate({ field: e.target.value })}
          />
        </div>
        <div />
        <div className="space-y-1.5">
          <Label>Inicio (MM/AAAA)</Label>
          <Input
            value={item.start}
            onChange={(e) => onUpdate({ start: e.target.value })}
          />
        </div>
        <div className="space-y-1.5">
          <Label>Fim (MM/AAAA)</Label>
          <Input
            value={item.end}
            onChange={(e) => onUpdate({ end: e.target.value })}
          />
        </div>
      </div>
      <div className="flex justify-end">
        {confirm ? (
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Tem certeza?</span>
            <Button type="button" variant="destructive" size="sm" onClick={onRemove}>
              Sim
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setConfirm(false)}
            >
              Nao
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={() => setConfirm(true)}
          >
            Remover
          </Button>
        )}
      </div>
    </div>
  );
}
