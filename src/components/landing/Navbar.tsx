"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ensureGsap } from "@/lib/gsap";

const LINKS = [
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#precos", label: "Precos" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const ctx = ensureGsap();
    if (!ctx) return;
    if (!navRef.current) return;
    ctx.gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
    });
  }, []);

  useEffect(() => {
    if (!isHome) {
      setScrolled(true);
      return;
    }
    function onScroll() {
      setScrolled(window.scrollY > 60);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const opaque = scrolled || !isHome;

  return (
    <nav
      ref={navRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background,border,backdrop-filter] duration-300",
        opaque
          ? "border-b border-white/[0.06] bg-[rgba(10,15,26,0.85)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="Aprova" className="text-white">
          <Logo size="md" variant="full" className="text-white [&_span]:text-white" />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-white/70 transition hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/login"
            className="text-sm text-white/70 transition hover:text-white"
          >
            Entrar
          </Link>
          <Link
            href="/cadastro"
            className={cn(
              buttonVariants({ size: "sm" }),
              "bg-primary text-primary-foreground hover:bg-primary/90",
            )}
          >
            Comecar gratis
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <button
          type="button"
          className="text-white md:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.06] bg-[rgba(10,15,26,0.95)] backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1 p-4">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm text-white/80 hover:bg-white/5"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="rounded-md px-3 py-2 text-sm text-white/80 hover:bg-white/5"
            >
              Entrar
            </Link>
            <Link
              href="/cadastro"
              onClick={() => setMobileOpen(false)}
              className={cn(
                buttonVariants({ size: "sm" }),
                "mt-2 w-full bg-primary text-primary-foreground",
              )}
            >
              Comecar gratis
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
