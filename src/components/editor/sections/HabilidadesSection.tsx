"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import type { SkillGroup } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function newGroup(): SkillGroup {
  return { id: crypto.randomUUID(), category: "", items: [] };
}

export function HabilidadesSection({
  data,
  onChange,
}: {
  data: SkillGroup[];
  onChange: (data: SkillGroup[]) => void;
}) {
  function update(id: string, patch: Partial<SkillGroup>) {
    onChange(data.map((g) => (g.id === id ? { ...g, ...patch } : g)));
  }
  function remove(id: string) {
    onChange(data.filter((g) => g.id !== id));
  }
  return (
    <div className="space-y-4">
      {data.map((g) => (
        <SkillGroupCard
          key={g.id}
          group={g}
          onUpdate={(p) => update(g.id, p)}
          onRemove={() => remove(g.id)}
        />
      ))}
      <Button variant="outline" onClick={() => onChange([...data, newGroup()])}>
        <Plus className="size-4" />
        Adicionar grupo
      </Button>
    </div>
  );
}

function SkillGroupCard({
  group,
  onUpdate,
  onRemove,
}: {
  group: SkillGroup;
  onUpdate: (patch: Partial<SkillGroup>) => void;
  onRemove: () => void;
}) {
  const [draft, setDraft] = useState("");
  const [confirm, setConfirm] = useState(false);

  function addItem() {
    const v = draft.trim();
    if (!v) return;
    onUpdate({ items: [...group.items, v] });
    setDraft("");
  }
  function removeItem(idx: number) {
    onUpdate({ items: group.items.filter((_, i) => i !== idx) });
  }

  return (
    <div className="space-y-3 rounded-lg border p-4">
      <div className="space-y-1.5">
        <Label>Categoria</Label>
        <Input
          value={group.category}
          placeholder="Linguagens / Frameworks / Ferramentas..."
          onChange={(e) => onUpdate({ category: e.target.value })}
        />
      </div>
      {group.items.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {group.items.map((it, i) => (
            <Badge key={i} variant="secondary" className="gap-1.5 py-1">
              <span>{it}</span>
              <button
                type="button"
                onClick={() => removeItem(i)}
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
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addItem();
            }
          }}
          placeholder="Nova habilidade (Enter para adicionar)"
        />
        <Button type="button" variant="outline" onClick={addItem}>
          Adicionar
        </Button>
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
            Remover grupo
          </Button>
        )}
      </div>
    </div>
  );
}
