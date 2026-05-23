"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ensureGsap } from "@/lib/gsap";

const gridStyle: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
  backgroundSize: "60px 60px",
};

export function CTASection() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = ensureGsap();
    if (!ctx || !root.current) return;
    const { gsap, ScrollTrigger } = ctx;
    const ownTriggers: InstanceType<typeof ScrollTrigger>[] = [];

    const entry = gsap.from(root.current.querySelectorAll(".cta-elements"), {
      y: 30,
      opacity: 0,
      stagger: 0.12,
      duration: 0.6,
      ease: "power2.out",
      scrollTrigger: {
        trigger: root.current,
        start: "top 70%",
      },
    });
    if (entry.scrollTrigger) ownTriggers.push(entry.scrollTrigger);

    const glow = gsap.to(root.current.querySelector(".cta-glow"), {
      scale: 1.1,
      opacity: 0.8,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    return () => {
      ownTriggers.forEach((t) => t.kill());
      glow.kill();
    };
  }, []);

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-[#0a0f1a] py-24 text-white"
    >
      <div className="absolute inset-0" style={gridStyle} aria-hidden />
      <div
        aria-hidden
        className="cta-glow absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(13,148,136,0.35) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
        <h2 className="cta-elements font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
          Comece agora. E gratis.
        </h2>
        <p className="cta-elements max-w-md text-white/70">
          Crie seu curriculo em minutos. Otimize quando precisar.
        </p>
        <Link
          href="/cadastro"
          className={cn(
            "cta-elements",
            buttonVariants({ size: "lg" }),
            "h-12 bg-primary px-8 text-primary-foreground hover:bg-primary/90",
          )}
        >
          Criar meu curriculo
          <ArrowRight className="size-4" />
        </Link>
        <p className="cta-elements text-xs text-white/40">
          Sem cartao de credito · Sem assinatura · Cancele quando quiser
        </p>
      </div>
    </section>
  );
}
