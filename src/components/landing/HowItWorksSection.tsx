"use client";

import { useEffect, useRef } from "react";
import { ensureGsap } from "@/lib/gsap";

const STEPS = [
  {
    number: "01",
    title: "Crie ou importe seu curriculo",
    description:
      "Escreva do zero usando o editor ou importe um PDF ou DOCX existente. A IA organiza tudo automaticamente.",
  },
  {
    number: "02",
    title: "Cole a descricao da vaga",
    description:
      "Copie o texto completo da vaga e cole no Aprova. Quanto mais detalhada a vaga, mais precisa a analise.",
  },
  {
    number: "03",
    title: "Receba seu curriculo otimizado",
    description:
      "Score de compatibilidade, keywords faltando, gaps por secao e reescrita automatica. Pronto para enviar.",
  },
];

export function HowItWorksSection() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = ensureGsap();
    if (!ctx || !root.current) return;
    const { gsap, ScrollTrigger } = ctx;

    const ownTriggers: InstanceType<typeof ScrollTrigger>[] = [];

    const lineTween = gsap.fromTo(
      root.current.querySelector(".steps-line"),
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: "top center",
        ease: "none",
        scrollTrigger: {
          trigger: root.current.querySelector(".steps-container"),
          start: "top 70%",
          end: "bottom 30%",
          scrub: 1,
        },
      },
    );
    if (lineTween.scrollTrigger) ownTriggers.push(lineTween.scrollTrigger);

    root.current.querySelectorAll<HTMLElement>(".step-item").forEach((item) => {
      const t = gsap.from(item, {
        x: -30,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: item,
          start: "top 80%",
        },
      });
      if (t.scrollTrigger) ownTriggers.push(t.scrollTrigger);
    });

    return () => {
      ownTriggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={root}
      id="como-funciona"
      className="scroll-mt-20 bg-background py-24"
    >
      <div className="mx-auto max-w-3xl px-6">
        <header className="mb-12 space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-primary">
            Como funciona
          </p>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
            De arquivo para aprovado em minutos
          </h2>
        </header>

        <div className="steps-container relative">
          <span
            aria-hidden
            className="steps-line absolute left-5 top-0 h-full w-px bg-primary/40 sm:left-7"
          />
          <div className="space-y-12">
            {STEPS.map((s) => (
              <div key={s.number} className="step-item flex gap-5 sm:gap-7">
                <span className="z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-background font-mono text-sm font-medium text-primary sm:size-14 sm:text-base">
                  {s.number}
                </span>
                <div className="pt-1.5 sm:pt-3">
                  <h3 className="font-heading text-lg font-semibold sm:text-xl">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                    {s.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
