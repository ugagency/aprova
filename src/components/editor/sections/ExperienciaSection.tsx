"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Plus, X } from "lucide-react";
import type { ExperienceItem } from "@/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function newExperience(): ExperienceItem {
  return {
    id: crypto.randomUUID(),
    company: "",
    role: "",
    start: "",
    end: "",
    current: false,
    description: "",
    bullets: [],
  };
}

export function ExperienciaSection({
  data,
  onChange,
}: {
  data: ExperienceItem[];
  onChange: (data: ExperienceItem[]) => void;
}) {
  function update(id: string, patch: Partial<ExperienceItem>) {
    onChange(data.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  }
  function remove(id: string) {
    onChange(data.filter((it) => it.id !== id));
  }
  function move(id: string, dir: -1 | 1) {
    const idx = data.findIndex((it) => it.id === id);
    if (idx < 0) return;
    const newIdx = idx + dir;
    if (newIdx < 0 || newIdx >= data.length) return;
    const copy = [...data];
    [copy[idx], copy[newIdx]] = [copy[newIdx], copy[idx]];
    onChange(copy);
  }

  return (
    <div className="space-y-3">
      {data.length > 0 && (
        <Accordion>
          {data.map((item, idx) => (
            <ExperienciaItemRow
              key={item.id}
              item={item}
              isFirst={idx === 0}
              isLast={idx === data.length - 1}
              onUpdate={(patch) => update(item.id, patch)}
              onRemove={() => remove(item.id)}
              onMoveUp={() => move(item.id, -1)}
              onMoveDown={() => move(item.id, 1)}
            />
          ))}
        </Accordion>
      )}

      <Button variant="outline" onClick={() => onChange([...data, newExperience()])}>
        <Plus className="size-4" />
        Adicionar experiencia
      </Button>
    </div>
  );
}

function ExperienciaItemRow({
  item,
  isFirst,
  isLast,
  onUpdate,
  onRemove,
  onMoveUp,
  onMoveDown,
}: {
  item: ExperienceItem;
  isFirst: boolean;
  isLast: boolean;
  onUpdate: (patch: Partial<ExperienceItem>) => void;
  onRemove: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}) {
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [bulletDraft, setBulletDraft] = useState("");

  const summary =
    [item.company, item.role].filter(Boolean).join(" — ") || "Nova experiencia";
  const dates = [item.start, item.current ? "atual" : item.end]
    .filter(Boolean)
    .join(" - ");

  function addBullet() {
    const v = bulletDraft.trim();
    if (!v) return;
    onUpdate({ bullets: [...item.bullets, v] });
    setBulletDraft("");
  }
  function removeBullet(idx: number) {
    onUpdate({ bullets: item.bullets.filter((_, i) => i !== idx) });
  }

  return (
    <AccordionItem value={item.id}>
      <AccordionTrigger>
        <div className="flex flex-1 items-center justify-between gap-3 pr-2">
          <span className="truncate">{summary}</span>
          {dates && (
            <span className="text-xs text-muted-foreground">{dates}</span>
          )}
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <div className="space-y-4 pt-1">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Empresa</Label>
              <Input
                value={item.company}
                onChange={(e) => onUpdate({ company: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Cargo</Label>
              <Input
                value={item.role}
                onChange={(e) => onUpdate({ role: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Inicio (MM/AAAA)</Label>
              <Input
                value={item.start}
                placeholder="03/2024"
                onChange={(e) => onUpdate({ start: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Fim (MM/AAAA)</Label>
              <Input
                value={item.end}
                placeholder="12/2024"
                disabled={item.current}
                onChange={(e) => onUpdate({ end: e.target.value })}
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              checked={item.current}
              onCheckedChange={(checked) => {
                const isCurrent = checked === true;
                onUpdate({ current: isCurrent, end: isCurrent ? "" : item.end });
              }}
            />
            Trabalho atual
          </label>

          <div className="space-y-1.5">
            <Label>Descricao</Label>
            <Textarea
              rows={3}
              value={item.description}
              onChange={(e) => onUpdate({ description: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label>Realizacoes</Label>
            {item.bullets.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {item.bullets.map((b, i) => (
                  <Badge key={i} variant="secondary" className="gap-1.5 py-1">
                    <span>{b}</span>
                    <button
                      type="button"
                      onClick={() => removeBullet(i)}
                      aria-label="Remover"
                      className="rounded p-0.5 hover:bg-background/60"
                    >
                      <X className="size-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
            <div className="flex gap-2">
              <Input
                value={bulletDraft}
                onChange={(e) => setBulletDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addBullet();
                  }
                }}
                placeholder="Nova realizacao (Enter para adicionar)"
              />
              <Button type="button" variant="outline" onClick={addBullet}>
                Adicionar
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between border-t pt-3">
            <div className="flex gap-1">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={isFirst}
                onClick={onMoveUp}
                aria-label="Mover para cima"
              >
                <ChevronUp className="size-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={isLast}
                onClick={onMoveDown}
                aria-label="Mover para baixo"
              >
                <ChevronDown className="size-4" />
              </Button>
            </div>
            {confirmRemove ? (
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Tem certeza?</span>
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={onRemove}
                >
                  Sim
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setConfirmRemove(false)}
                >
                  Nao
                </Button>
              </div>
            ) : (
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={() => setConfirmRemove(true)}
              >
                Remover experiencia
              </Button>
            )}
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
