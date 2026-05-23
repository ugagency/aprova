"use client";

import type { PersonalInfo } from "@/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const FIELDS: {
  name: keyof Omit<PersonalInfo, "summary">;
  label: string;
  type?: string;
  placeholder?: string;
}[] = [
  { name: "name", label: "Nome completo" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Telefone" },
  { name: "location", label: "Localizacao", placeholder: "Cidade, Estado" },
  { name: "linkedin", label: "LinkedIn", placeholder: "linkedin.com/in/seu-perfil" },
  { name: "website", label: "Website", placeholder: "https://" },
];

export function DadosPessoaisSection({
  data,
  onChange,
}: {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {FIELDS.map((f) => (
        <div key={f.name} className="space-y-1.5">
          <Label htmlFor={f.name}>{f.label}</Label>
          <Input
            id={f.name}
            type={f.type ?? "text"}
            placeholder={f.placeholder}
            value={data[f.name] ?? ""}
            onChange={(e) => onChange({ ...data, [f.name]: e.target.value })}
          />
        </div>
      ))}
      <div className="space-y-1.5 md:col-span-2">
        <Label htmlFor="summary">Resumo profissional</Label>
        <Textarea
          id="summary"
          rows={4}
          value={data.summary ?? ""}
          onChange={(e) => onChange({ ...data, summary: e.target.value })}
        />
      </div>
    </div>
  );
}
