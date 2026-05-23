"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { CertificationItem } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function newCert(): CertificationItem {
  return {
    id: crypto.randomUUID(),
    name: "",
    issuer: "",
    date: "",
    url: "",
  };
}

export function CertificacoesSection({
  data,
  onChange,
}: {
  data: CertificationItem[];
  onChange: (data: CertificationItem[]) => void;
}) {
  function update(id: string, patch: Partial<CertificationItem>) {
    onChange(data.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  }
  function remove(id: string) {
    onChange(data.filter((c) => c.id !== id));
  }

  return (
    <div className="space-y-4">
      {data.map((item) => (
        <CertItem
          key={item.id}
          item={item}
          onUpdate={(p) => update(item.id, p)}
          onRemove={() => remove(item.id)}
        />
      ))}
      <Button variant="outline" onClick={() => onChange([...data, newCert()])}>
        <Plus className="size-4" />
        Adicionar certificacao
      </Button>
    </div>
  );
}

function CertItem({
  item,
  onUpdate,
  onRemove,
}: {
  item: CertificationItem;
  onUpdate: (patch: Partial<CertificationItem>) => void;
  onRemove: () => void;
}) {
  const [confirm, setConfirm] = useState(false);
  return (
    <div className="space-y-3 rounded-lg border p-4">
      <div className="grid gap-3 md:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Nome</Label>
          <Input
            value={item.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
          />
        </div>
        <div className="space-y-1.5">
          <Label>Emissor</Label>
          <Input
            value={item.issuer}
            onChange={(e) => onUpdate({ issuer: e.target.value })}
          />
        </div>
        <div className="space-y-1.5">
          <Label>Data (MM/AAAA)</Label>
          <Input
            value={item.date}
            onChange={(e) => onUpdate({ date: e.target.value })}
          />
        </div>
        <div className="space-y-1.5">
          <Label>URL (opcional)</Label>
          <Input
            value={item.url}
            onChange={(e) => onUpdate({ url: e.target.value })}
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
