"use client";

import { useEffect, useRef } from "react";
import {
  BarChart3,
  CreditCard,
  FileSearch,
  Mail,
  Palette,
  Wand2,
} from "lucide-react";
import { ensureGsap } from "@/lib/gsap";

const FEATURES = [
  {
    icon: BarChart3,
    title: "Analise ATS",
    description:
      "Score de compatibilidade 0-100 com detalhamento por secao do curriculo.",
  },
  {
    icon: Wand2,
    title: "Reescrita automatica",
    description:
      "A IA reescreve as secoes problematicas incorporando as keywords da vaga naturalmente.",
  },
  {
    icon: FileSearch,
    title: "Importar PDF ou DOCX",
    description:
      "Ja tem um curriculo? Importe e a IA organiza tudo automaticamente em segundos.",
  },
  {
    icon: Palette,
    title: "4 templates profissionais",
    description:
      "Modern, Corporate, Minimal e Creative. Troque em tempo real e exporte em PDF.",
  },
  {
    icon: Mail,
    title: "Carta de apresentacao",
    description:
      "Gere cartas personalizadas para cada vaga usando os dados do seu curriculo. Gratuito.",
  },
  {
    icon: CreditCard,
    title: "Sem assinatura",
    description:
      "Pague apenas quando otimizar para uma vaga especifica. R$4,90 por analise. Sem mensalidade.",
  },
];

export function FeaturesSection() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = ensureGsap();
    if (!ctx || !root.current) return;
    const { gsap, ScrollTrigger } = ctx;
    const ownTriggers: InstanceType<typeof ScrollTrigger>[] = [];

    const t = gsap.from(root.current.querySelectorAll(".feature-card"), {
      y: 40,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: "power2.out",
      scrollTrigger: {
        trigger: root.current.querySelector(".features-grid"),
        start: "top 75%",
      },
    });
    if (t.scrollTrigger) ownTriggers.push(t.scrollTrigger);

    return () => {
      ownTriggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={root} className="bg-muted/30 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <header className="mb-12 max-w-2xl space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-primary">
            Recursos
          </p>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
            Tudo que voce precisa em um lugar so
          </h2>
        </header>

        <div className="features-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="feature-card rounded-xl border bg-card p-6 transition hover:border-primary/40 hover:shadow-md"
            >
              <span className="mb-4 inline-flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <h3 className="font-heading text-base font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
