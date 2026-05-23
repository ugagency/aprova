"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ensureGsap } from "@/lib/gsap";

const FREE_ITEMS = [
  "Criar e editar curriculo",
  "Importar PDF ou DOCX",
  "4 templates profissionais",
  "Exportar PDF (com marca dagua)",
  "Carta de apresentacao",
];

const PAID_ITEMS = [
  "Tudo do plano gratis",
  "Analise de compatibilidade ATS",
  "Score 0-100",
  "Keywords encontradas e faltando",
  "Gaps por secao identificados",
  "Reescrita automatica da IA",
  "Export PDF sem marca dagua",
];

export function PricingSection() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = ensureGsap();
    if (!ctx || !root.current) return;
    const { gsap, ScrollTrigger } = ctx;
    const ownTriggers: InstanceType<typeof ScrollTrigger>[] = [];

    const t = gsap.from(root.current.querySelectorAll(".pricing-card"), {
      y: 50,
      opacity: 0,
      duration: 0.7,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: root.current,
        start: "top 70%",
      },
    });
    if (t.scrollTrigger) ownTriggers.push(t.scrollTrigger);

    return () => {
      ownTriggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={root}
      id="precos"
      className="scroll-mt-20 bg-background py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <header className="mb-12 space-y-2 text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-primary">
            Precos
          </p>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
            Simples. Sem surpresas.
          </h2>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Free */}
          <div className="pricing-card rounded-2xl border bg-card p-8">
            <header className="space-y-1">
              <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                Gratis
              </p>
              <p className="font-heading text-4xl font-extrabold tracking-tight">
                R$ 0
                <span className="text-base font-normal text-muted-foreground">
                  /sempre
                </span>
              </p>
              <p className="text-sm text-muted-foreground">
                Criar e editar quantos curriculos quiser.
              </p>
            </header>
            <ul className="my-6 space-y-2 text-sm">
              {FREE_ITEMS.map((i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-500" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/cadastro"
              className={cn(buttonVariants({ variant: "outline" }), "w-full")}
            >
              Comecar gratis
            </Link>
          </div>

          {/* Paid */}
          <div
            className="pricing-card relative rounded-2xl border-2 border-primary bg-card p-8"
            style={{ boxShadow: "0 20px 60px -20px hsl(175 84% 32% / 0.35)" }}
          >
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
              ★ Popular
            </span>
            <header className="space-y-1">
              <p className="text-sm font-medium uppercase tracking-wider text-primary">
                Otimizacao ATS
              </p>
              <p className="font-heading text-4xl font-extrabold tracking-tight">
                R$ 4,90
                <span className="text-base font-normal text-muted-foreground">
                  /analise
                </span>
              </p>
              <p className="text-sm text-muted-foreground">
                Pague so quando otimizar para uma vaga.
              </p>
            </header>
            <ul className="my-6 space-y-2 text-sm">
              {PAID_ITEMS.map((i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/cadastro"
              className={cn(
                buttonVariants({}),
                "w-full bg-primary text-primary-foreground hover:bg-primary/90",
              )}
            >
              Comecar — e gratis
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          Sem assinatura · Sem cartao de credito para comecar · Cancele quando
          quiser
        </p>
      </div>
    </section>
  );
}
