"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, ChevronDown, ChevronUp, Download, Loader2, X } from "lucide-react";
import { useExportPDF } from "@/hooks/useExportPDF";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ResumePreview } from "@/components/resume/ResumePreview";
import { ScoreGauge } from "./ScoreGauge";
import type { Resume } from "@/types";
import { cn, formatDate } from "@/lib/utils";

const SECTION_LABELS: Record<string, string> = {
  experience: "Experiencia",
  education: "Formacao",
  skills: "Habilidades",
  summary: "Resumo",
  languages: "Idiomas",
  certifications: "Certificacoes",
  personal: "Dados pessoais",
};

function simpleDiff(before: string, after: string) {
  const beforeWords = new Set(
    (before ?? "").toLowerCase().split(/\s+/).filter(Boolean),
  );
  return (after ?? "").split(/(\s+)/).map((token, i) => ({
    key: `${i}-${token}`,
    token,
    isNew:
      /\S/.test(token) && !beforeWords.has(token.toLowerCase().replace(/[.,;:!?()]/g, "")),
  }));
}

export function ResultadoATS({
  version,
  base,
}: {
  version: Resume;
  base: Resume;
}) {
  const score = version.ats_score ?? 0;
  const analysis = version.content.ats_analysis;
  const { exportPDF, isExporting } = useExportPDF(version.id, false);

  return (
    <div className="space-y-8 p-6 md:p-8">
      <header className="space-y-1">
        <Link
          href={`/editor/${base.id}`}
          className="text-xs text-muted-foreground hover:underline"
        >
          ← Voltar ao curriculo base
        </Link>
        <h1 className="text-2xl font-semibold">Resultado da analise ATS</h1>
        <p className="text-sm text-muted-foreground">
          Gerada em {formatDate(version.created_at)} para a vaga colada
        </p>
      </header>

      <Card>
        <CardContent className="flex flex-col items-center gap-6 p-6 md:flex-row md:items-stretch md:justify-between">
          <div className="flex justify-center md:justify-start">
            <ScoreGauge score={score} />
          </div>
          <div className="flex flex-1 flex-col justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Vaga analisada
              </p>
              <p className="line-clamp-4 text-sm">
                {version.job_description ?? "—"}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                onClick={exportPDF}
                disabled={isExporting}
                variant="outline"
                size="sm"
              >
                {isExporting ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Download className="size-4" />
                )}
                Exportar PDF
              </Button>
              <Link
                href={`/editor/${base.id}`}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Ver curriculo original
              </Link>
              <Link
                href={`/editor/${base.id}/cover-letter?from=${version.id}`}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Gerar carta para esta vaga
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>

      <KeywordsSection analysis={analysis} />
      <GapsSection analysis={analysis} />
      <DiffSection version={version} base={base} />

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Preview do curriculo otimizado</h2>
        <div className="h-[900px] overflow-hidden rounded-lg border">
          <ResumePreview
            content={version.content}
            template={version.template_id}
          />
        </div>
      </section>
    </div>
  );
}

function KeywordsSection({ analysis }: { analysis: Resume["content"]["ats_analysis"] }) {
  const found = analysis.keywords_found ?? [];
  const missing = analysis.keywords_missing ?? [];
  if (found.length === 0 && missing.length === 0) return null;

  return (
    <section className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">
            Keywords encontradas{" "}
            <span className="text-muted-foreground">({found.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {found.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Nenhuma keyword da vaga foi identificada no curriculo.
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {found.map((k, i) => (
                <Badge
                  key={`${k}-${i}`}
                  className="gap-1 border-emerald-200 bg-emerald-100 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-900/50 dark:bg-emerald-900/30 dark:text-emerald-300"
                >
                  <Check className="size-3" />
                  {k}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">
            Keywords faltando{" "}
            <span className="text-muted-foreground">({missing.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {missing.length === 0 ? (
            <p className="text-sm text-emerald-700 dark:text-emerald-400">
              Voce cobriu todas as keywords da vaga.
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {missing.map((k, i) => (
                <Badge
                  key={`${k}-${i}`}
                  className="gap-1 border-rose-200 bg-rose-100 text-rose-800 hover:bg-rose-100 dark:border-rose-900/50 dark:bg-rose-900/30 dark:text-rose-300"
                >
                  <X className="size-3" />
                  {k}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}

function GapsSection({ analysis }: { analysis: Resume["content"]["ats_analysis"] }) {
  const entries = Object.entries(analysis.gaps_by_section ?? {}).filter(
    ([, v]) => Boolean(v),
  );
  if (entries.length === 0) return null;

  const missingCount = analysis.keywords_missing?.length ?? 0;
  const severityClass =
    missingCount > 3
      ? "border-l-rose-500"
      : missingCount > 0
        ? "border-l-amber-500"
        : "border-l-emerald-500";

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">Gaps por secao</h2>
      <div className="grid gap-3 md:grid-cols-2">
        {entries.map(([section, gap]) => (
          <Card
            key={section}
            className={cn("border-l-4", severityClass)}
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">
                {SECTION_LABELS[section] ?? section}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {typeof gap === "string"
                ? gap
                : JSON.stringify(gap)}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function DiffSection({ version, base }: { version: Resume; base: Resume }) {
  const beforeSummary = base.content.personal.summary ?? "";
  const afterSummary = version.content.personal.summary ?? "";
  const summaryChanged = beforeSummary !== afterSummary;

  const beforeExp = base.content.experience ?? [];
  const afterExp = version.content.experience ?? [];

  const changedExps = afterExp
    .map((expAfter) => {
      const expBefore = beforeExp.find((e) => e.id === expAfter.id);
      if (!expBefore) return null;
      const beforeText = [expBefore.description, ...expBefore.bullets].join(" ");
      const afterText = [expAfter.description, ...expAfter.bullets].join(" ");
      if (beforeText === afterText) return null;
      return { before: expBefore, after: expAfter };
    })
    .filter(Boolean) as Array<{
    before: NonNullable<typeof beforeExp>[number];
    after: NonNullable<typeof afterExp>[number];
  }>;

  if (!summaryChanged && changedExps.length === 0) return null;

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">Antes e depois</h2>
      {summaryChanged && (
        <DiffCard
          title="Resumo profissional"
          before={beforeSummary}
          after={afterSummary}
        />
      )}
      {changedExps.map(({ before, after }) => {
        const beforeText = [before.description, ...before.bullets]
          .filter(Boolean)
          .join("\n• ");
        const afterText = [after.description, ...after.bullets]
          .filter(Boolean)
          .join("\n• ");
        return (
          <DiffCard
            key={after.id}
            title={`${after.company || "Experiencia"} — ${after.role || ""}`}
            before={beforeText}
            after={afterText}
          />
        );
      })}
    </section>
  );
}

function DiffCard({
  title,
  before,
  after,
}: {
  title: string;
  before: string;
  after: string;
}) {
  const [open, setOpen] = useState(true);
  const diff = simpleDiff(before, after);

  return (
    <Card>
      <CardHeader className="pb-2">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between text-left"
        >
          <CardTitle className="text-sm">{title}</CardTitle>
          {open ? (
            <ChevronUp className="size-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="size-4 text-muted-foreground" />
          )}
        </button>
      </CardHeader>
      {open && (
        <CardContent className="grid gap-3 md:grid-cols-2">
          <div>
            <p className="mb-1 text-xs font-medium uppercase text-muted-foreground">
              Antes
            </p>
            <p className="whitespace-pre-wrap text-sm text-muted-foreground">
              {before || "—"}
            </p>
          </div>
          <div>
            <p className="mb-1 text-xs font-medium uppercase text-muted-foreground">
              Depois
            </p>
            <p className="whitespace-pre-wrap text-sm">
              {diff.map((d) =>
                d.isNew ? (
                  <mark
                    key={d.key}
                    className="bg-emerald-100 px-0.5 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-100"
                  >
                    {d.token}
                  </mark>
                ) : (
                  <span key={d.key}>{d.token}</span>
                ),
              )}
            </p>
          </div>
        </CardContent>
      )}
      <Separator className="mt-2" />
    </Card>
  );
}
