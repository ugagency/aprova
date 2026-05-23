"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ensureGsap } from "@/lib/gsap";

const gridStyle: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
  backgroundSize: "60px 60px",
};

const glowStyle: React.CSSProperties = {
  background:
    "radial-gradient(ellipse 600px 400px at 50% 40%, rgba(13,148,136,0.18) 0%, transparent 70%)",
};

export function HeroSection() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = ensureGsap();
    if (!ctx || !root.current) return;
    const { gsap } = ctx;

    const tl = gsap.timeline({ delay: 0.2 });
    tl.from(root.current.querySelectorAll(".hero-badge"), {
      y: 20,
      opacity: 0,
      duration: 0.5,
      ease: "power2.out",
    })
      .from(
        root.current.querySelectorAll(".hero-h1-line"),
        {
          y: 40,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.12,
        },
        "-=0.2",
      )
      .from(
        root.current.querySelectorAll(".hero-sub"),
        { y: 20, opacity: 0, duration: 0.5, ease: "power2.out" },
        "-=0.3",
      )
      .from(
        root.current.querySelectorAll(".hero-cta"),
        {
          y: 20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
        },
        "-=0.2",
      )
      .from(
        root.current.querySelectorAll(".hero-scroll"),
        { opacity: 0, duration: 0.4 },
        "-=0.1",
      );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={root}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0a0f1a] text-white"
    >
      <div className="absolute inset-0" style={gridStyle} aria-hidden />
      <div className="absolute inset-0" style={glowStyle} aria-hidden />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 text-center">
        <span className="hero-badge inline-flex items-center gap-2 rounded-full border border-[hsl(175_84%_32%/0.4)] bg-[hsl(175_84%_32%/0.08)] px-3 py-1 text-xs font-medium text-[hsl(175_84%_60%)]">
          <Sparkles className="size-3" />
          Analise ATS com Inteligencia Artificial
        </span>

        <h1
          className="font-heading text-balance font-extrabold leading-[1.05] tracking-tight"
          style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
        >
          <span className="hero-h1-line block">Seu curriculo merece</span>
          <span className="hero-h1-line block">chegar ate o RH</span>
        </h1>

        <p className="hero-sub max-w-xl text-balance text-[15px] text-white/65 sm:text-base">
          75% dos curriculos sao rejeitados por sistemas automaticos antes de
          qualquer humano ler. O Aprova analisa o seu, da um score e reescreve
          o que precisa.
        </p>

        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/cadastro"
            className={cn(
              "hero-cta",
              buttonVariants({ size: "lg" }),
              "h-11 bg-primary px-6 text-primary-foreground hover:bg-primary/90",
            )}
          >
            Criar meu curriculo — e gratis
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="#como-funciona"
            className="hero-cta inline-flex items-center gap-1 text-sm text-white/70 transition hover:text-white"
          >
            Ver como funciona <ChevronDown className="size-4" />
          </Link>
        </div>

        <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40">
          <ChevronDown className="size-5 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
