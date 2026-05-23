"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { Loader2, RotateCcw, Sparkles, Target } from "lucide-react";
import { toast } from "sonner";
import { generateCareerRecommendations } from "@/actions/ats";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ensureGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import type { CareerAnalysis, CareerFitLevel } from "@/types";
import { CargoCard } from "./CargoCard";

const FILTERS: { value: CareerFitLevel | "todos"; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "alto", label: "Alto fit" },
  { value: "medio", label: "Fit medio" },
  { value: "desenvolvimento", label: "Em desenvolvimento" },
];

export function CargosClient({
  resumeId,
  resumeTitle,
  resumeIsEmpty,
}: {
  resumeId: string;
  resumeTitle: string;
  resumeIsEmpty: boolean;
}) {
  const [analysis, setAnalysis] = useState<CareerAnalysis | null>(null);
  const [filter, setFilter] = useState<CareerFitLevel | "todos">("todos");
  const [isPending, startTransition] = useTransition();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isPending) {
      setProgress(0);
      return;
    }
    setProgress(15);
    const id = setInterval(() => {
      setProgress((p) => (p < 90 ? p + 3 : p));
    }, 400);
    return () => clearInterval(id);
  }, [isPending]);

  useEffect(() => {
    if (!analysis) return;
    const ctx = ensureGsap();
    if (!ctx) return;
    const tween = ctx.gsap.from(".cargo-card", {
      y: 30,
      opacity: 0,
      duration: 0.5,
      stagger: 0.08,
      ease: "power2.out",
      delay: 0.15,
    });
    return () => {
      tween.kill();
    };
  }, [analysis, filter]);

  function handleAnalyze() {
    startTransition(async () => {
      const result = await generateCareerRecommendations(resumeId);
      if ("error" in result) {
        toast.error(result.error);
        return;
      }
      setAnalysis(result.analysis);
      setFilter("todos");
    });
  }

  const counts = {
    alto:
      analysis?.recommendations.filter((r) => r.fit === "alto").length ?? 0,
    medio:
      analysis?.recommendations.filter((r) => r.fit === "medio").length ?? 0,
    desenvolvimento:
      analysis?.recommendations.filter((r) => r.fit === "desenvolvimento")
        .length ?? 0,
  };

  const filtered =
    analysis?.recommendations.filter((r) =>
      filter === "todos" ? true : r.fit === filter,
    ) ?? [];

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6 md:p-8">
      <header className="space-y-1">
        <Link
          href={`/editor/${resumeId}`}
          className="text-xs text-muted-foreground hover:underline"
        >
          ← Voltar ao editor
        </Link>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-heading text-2xl font-extrabold tracking-tight">
              Cargos ideais para o seu perfil
            </h1>
            <p className="text-sm text-muted-foreground">
              Curriculo: <span className="font-medium">{resumeTitle}</span>
              <span className="ml-2 rounded-full border bg-muted/40 px-2 py-0.5 text-[10px] uppercase">
                Gratis
              </span>
            </p>
          </div>
          {analysis && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleAnalyze}
              disabled={isPending}
            >
              {isPending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <RotateCcw className="size-4" />
              )}
              Analisar novamente
            </Button>
          )}
        </div>
      </header>

      {resumeIsEmpty && !analysis ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <Target className="size-10 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Seu curriculo esta vazio. Adicione experiencias e habilidades para
              receber recomendacoes de cargos.
            </p>
            <Link
              href={`/editor/${resumeId}`}
              className={cn(buttonVariants({}), "")}
            >
              Completar meu curriculo
            </Link>
          </CardContent>
        </Card>
      ) : !analysis ? (
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-2 flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Target className="size-6" />
            </div>
            <CardTitle>Descubra cargos ideais para o seu perfil</CardTitle>
            <CardDescription>
              A IA analisa suas experiencias, habilidades e formacao e
              recomenda os cargos com maior compatibilidade.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isPending && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="size-4 animate-spin" />
                  Analisando seu perfil...
                </div>
                <Progress value={progress} />
              </div>
            )}
            <div className="flex justify-center">
              <Button onClick={handleAnalyze} disabled={isPending}>
                {isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Sparkles className="size-4" />
                )}
                Analisar meu perfil
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                {analysis.profile_level}
              </CardTitle>
              <CardDescription>{analysis.summary}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Habilidades principais
              </p>
              <div className="flex flex-wrap gap-1.5">
                {analysis.strongest_skills.map((s) => (
                  <Badge key={s} variant="secondary">
                    {s}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const count =
                f.value === "todos"
                  ? analysis.recommendations.length
                  : counts[f.value];
              const active = filter === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setFilter(f.value)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs transition",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground",
                  )}
                >
                  {f.label} ({count})
                </button>
              );
            })}
          </div>

          {filtered.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-sm text-muted-foreground">
                Nenhum cargo neste filtro.
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filtered.map((rec, i) => (
                <CargoCard
                  key={`${rec.title}-${i}`}
                  recommendation={rec}
                  index={i}
                  resumeId={resumeId}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
