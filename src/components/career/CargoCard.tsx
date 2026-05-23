"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, Check, Lightbulb, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ensureGsap } from "@/lib/gsap";
import type { CareerFitLevel, CareerRecommendation } from "@/types";

const FIT_CONFIG: Record<
  CareerFitLevel,
  { badge: string; bar: string; label: string; icon: string }
> = {
  alto: {
    badge:
      "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-900/50",
    bar: "bg-emerald-500",
    label: "Alto fit",
    icon: "✦",
  },
  medio: {
    badge:
      "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-900/50",
    bar: "bg-amber-500",
    label: "Fit medio",
    icon: "◈",
  },
  desenvolvimento: {
    badge:
      "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800/50 dark:text-slate-300 dark:border-slate-700",
    bar: "bg-slate-400",
    label: "Em desenvolvimento",
    icon: "○",
  },
};

export function CargoCard({
  recommendation,
  index,
  resumeId,
}: {
  recommendation: CareerRecommendation;
  index: number;
  resumeId: string;
}) {
  const barRef = useRef<HTMLSpanElement>(null);
  const config = FIT_CONFIG[recommendation.fit];
  const canOptimize =
    recommendation.fit === "alto" || recommendation.fit === "medio";

  useEffect(() => {
    const ctx = ensureGsap();
    if (!ctx || !barRef.current) return;
    const tween = ctx.gsap.fromTo(
      barRef.current,
      { width: "0%" },
      {
        width: `${recommendation.fit_score}%`,
        duration: 0.8,
        ease: "power2.out",
        delay: index * 0.1,
      },
    );
    return () => {
      tween.kill();
    };
  }, [index, recommendation.fit_score]);

  return (
    <Card className="cargo-card flex h-full flex-col">
      <CardContent className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className={cn("border gap-1", config.badge)}>
            <span aria-hidden>{config.icon}</span>
            {config.label}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {recommendation.area}
          </Badge>
        </div>

        <div>
          <h3 className="font-heading text-lg font-semibold leading-tight">
            {recommendation.title}
          </h3>
          <div className="mt-2 flex items-center gap-2">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
              <span
                ref={barRef}
                className={cn("block h-full rounded-full", config.bar)}
                style={{ width: "0%" }}
              />
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {recommendation.fit_score}%
            </span>
          </div>
        </div>

        {recommendation.why_fits.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Por que voce se encaixa
            </p>
            <ul className="space-y-1 text-sm">
              {recommendation.why_fits.map((reason, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-600 dark:text-emerald-500" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {recommendation.missing.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              O que desenvolver
            </p>
            <ul className="space-y-1 text-sm">
              {recommendation.missing.map((item, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <TrendingUp className="mt-0.5 size-3.5 shrink-0 text-amber-600 dark:text-amber-500" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {recommendation.next_step && (
          <div className="rounded-md border border-primary/20 bg-primary/5 p-3">
            <p className="flex items-start gap-1.5 text-sm">
              <Lightbulb className="mt-0.5 size-3.5 shrink-0 text-primary" />
              <span>
                <span className="font-medium">Proximo passo: </span>
                {recommendation.next_step}
              </span>
            </p>
          </div>
        )}

        <div className="mt-auto pt-1">
          {canOptimize ? (
            <Link
              href={`/editor/${resumeId}/otimizar`}
              className={cn(
                buttonVariants({ size: "sm" }),
                "w-full bg-primary text-primary-foreground hover:bg-primary/90",
              )}
            >
              Otimizar curriculo para esta vaga
              <ArrowRight className="size-4" />
            </Link>
          ) : (
            <p className="text-center text-xs text-muted-foreground">
              Desenvolva os pontos acima para liberar otimizacao
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
