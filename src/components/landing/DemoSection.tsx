"use client";

import { useEffect, useRef } from "react";
import { Check, X } from "lucide-react";
import { ensureGsap } from "@/lib/gsap";

const TARGET_SCORE = 87;
const FOUND_KEYWORDS = [
  "React",
  "TypeScript",
  "Next.js",
  "Git",
  "API REST",
  "Tailwind",
  "Figma",
  "Agile",
];
const MISSING_KEYWORDS = ["Docker", "AWS", "GraphQL"];

// Semicirculo do gauge: raio 80, perimetro = pi * r
const ARC_LENGTH = Math.PI * 80;

const gridStyle: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
  backgroundSize: "60px 60px",
};

export function DemoSection() {
  const root = useRef<HTMLElement>(null);
  const scoreRef = useRef<SVGTSpanElement>(null);
  const arcRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const ctx = ensureGsap();
    if (!ctx || !root.current) return;
    const { gsap, ScrollTrigger } = ctx;
    const ownTriggers: InstanceType<typeof ScrollTrigger>[] = [];

    // 1. Score counter + gauge sincronizados
    const scoreObj = { value: 0 };
    const scoreTween = gsap.to(scoreObj, {
      value: TARGET_SCORE,
      duration: 2,
      ease: "power2.out",
      onUpdate: () => {
        if (scoreRef.current) {
          scoreRef.current.textContent = Math.round(scoreObj.value).toString();
        }
        if (arcRef.current) {
          const progress = scoreObj.value / 100;
          arcRef.current.style.strokeDashoffset = String(
            ARC_LENGTH * (1 - progress),
          );
        }
      },
      scrollTrigger: {
        trigger: root.current.querySelector(".demo-card"),
        start: "top 65%",
        once: true,
      },
    });
    if (scoreTween.scrollTrigger) ownTriggers.push(scoreTween.scrollTrigger);

    // 2. Keywords encontradas
    const foundTween = gsap.from(root.current.querySelectorAll(".kw-found"), {
      scale: 0.8,
      opacity: 0,
      duration: 0.4,
      stagger: 0.08,
      ease: "back.out(1.2)",
      scrollTrigger: {
        trigger: root.current.querySelector(".demo-card"),
        start: "top 65%",
        once: true,
      },
    });
    if (foundTween.scrollTrigger) ownTriggers.push(foundTween.scrollTrigger);

    // 3. Keywords faltando (depois)
    const missingTween = gsap.from(
      root.current.querySelectorAll(".kw-missing"),
      {
        scale: 0.8,
        opacity: 0,
        duration: 0.4,
        stagger: 0.08,
        ease: "back.out(1.2)",
        delay: 0.8,
        scrollTrigger: {
          trigger: root.current.querySelector(".demo-card"),
          start: "top 65%",
          once: true,
        },
      },
    );
    if (missingTween.scrollTrigger)
      ownTriggers.push(missingTween.scrollTrigger);

    // 4. Texto do gap
    const gapTween = gsap.from(root.current.querySelector(".gap-text"), {
      opacity: 0,
      y: 10,
      duration: 0.5,
      delay: 1.6,
      scrollTrigger: {
        trigger: root.current.querySelector(".demo-card"),
        start: "top 65%",
        once: true,
      },
    });
    if (gapTween.scrollTrigger) ownTriggers.push(gapTween.scrollTrigger);

    return () => {
      ownTriggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-[#0a0f1a] py-24 text-white"
    >
      <div className="absolute inset-0" style={gridStyle} aria-hidden />

      <div className="relative mx-auto max-w-3xl px-6">
        <header className="mb-10 space-y-2 text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-[hsl(175_84%_60%)]">
            Veja na pratica
          </p>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
            Analise real. Resultado concreto.
          </h2>
        </header>

        <div
          className="demo-card relative mx-auto max-w-xl rounded-2xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm"
          style={{ boxShadow: "0 0 80px rgba(13,148,136,0.1)" }}
        >
          {/* Gauge + score */}
          <div className="flex flex-col items-center pb-6">
            <svg viewBox="0 0 220 130" className="w-48">
              <path
                d="M 30 110 A 80 80 0 1 1 190 110"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth={16}
                strokeLinecap="round"
              />
              <path
                ref={arcRef}
                d="M 30 110 A 80 80 0 1 1 190 110"
                fill="none"
                stroke="#0D9488"
                strokeWidth={16}
                strokeLinecap="round"
                style={{
                  strokeDasharray: ARC_LENGTH,
                  strokeDashoffset: ARC_LENGTH,
                }}
              />
              <text
                x="110"
                y="100"
                textAnchor="middle"
                fill="white"
                fontSize="36"
                fontWeight={800}
                fontFamily="var(--font-heading)"
              >
                <tspan ref={scoreRef}>0</tspan>
              </text>
              <text
                x="110"
                y="122"
                textAnchor="middle"
                fill="rgba(255,255,255,0.5)"
                fontSize="12"
              >
                / 100
              </text>
            </svg>
            <p className="-mt-2 text-xs uppercase tracking-wider text-white/50">
              Score ATS
            </p>
          </div>

          <div className="space-y-5 border-t border-white/10 pt-6">
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-white/50">
                Keywords encontradas
              </p>
              <div className="flex flex-wrap gap-1.5">
                {FOUND_KEYWORDS.map((k) => (
                  <span
                    key={k}
                    className="kw-found inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs text-emerald-300"
                  >
                    <Check className="size-3" />
                    {k}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-white/50">
                Keywords faltando
              </p>
              <div className="flex flex-wrap gap-1.5">
                {MISSING_KEYWORDS.map((k) => (
                  <span
                    key={k}
                    className="kw-missing inline-flex items-center gap-1 rounded-full border border-rose-500/30 bg-rose-500/10 px-2.5 py-0.5 text-xs text-rose-300"
                  >
                    <X className="size-3" />
                    {k}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-white/50">
                Gap identificado
              </p>
              <p className="gap-text text-sm leading-relaxed text-white/80">
                &quot;Suas experiencias nao mencionam deploy em infraestrutura
                em nuvem, que e citado como requisito essencial nesta vaga.&quot;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
