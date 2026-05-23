"use client";

import { useEffect, useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ensureGsap } from "@/lib/gsap";

const FAQS = [
  {
    q: "O que e ATS e por que importa?",
    a: "ATS (Applicant Tracking System) e o sistema que filtra curriculos automaticamente antes de chegar ao recrutador. Cerca de 75% dos curriculos sao rejeitados nessa etapa, principalmente por falta de keywords da vaga ou formatacao incompativel.",
  },
  {
    q: "Como funciona a analise de compatibilidade?",
    a: "Voce cola a descricao da vaga, a IA compara com seu curriculo e gera um score 0-100. Indicamos quais keywords da vaga estao no seu CV, quais faltam, em quais secoes ha gaps, e geramos uma versao reescrita do curriculo otimizada para a vaga.",
  },
  {
    q: "Meus dados ficam salvos no Aprova?",
    a: "Sim, em infraestrutura segura (Supabase). Seus curriculos sao acessiveis apenas por voce. Voce pode excluir conta e dados a qualquer momento.",
  },
  {
    q: "Posso usar para qualquer tipo de vaga?",
    a: "Sim. O Aprova funciona com qualquer area — tecnologia, saude, juridico, vendas, marketing etc. A IA adapta a analise ao vocabulario da vaga colada.",
  },
  {
    q: "Como funciona o pagamento de R$4,90?",
    a: "Pagamento unitario, sem assinatura. Voce paga R$4,90 cada vez que quiser gerar uma analise ATS para uma vaga especifica. Criar e editar curriculos e gratis para sempre.",
  },
  {
    q: "O Aprova garante que serei chamado para entrevista?",
    a: "Nao. Otimizamos para que seu curriculo passe pelos filtros ATS e chegue ao recrutador humano. A decisao de chamar para entrevista depende de muitos fatores que nao controlamos.",
  },
  {
    q: "Posso importar meu curriculo atual?",
    a: "Sim. Aceitamos PDF e DOCX de ate 5MB. A IA extrai e organiza automaticamente em segundos. PDFs escaneados (imagens) nao funcionam — apenas texto extraivel.",
  },
  {
    q: "Quantas vezes posso otimizar o mesmo curriculo?",
    a: "Quantas quiser. Cada vaga e uma analise diferente (1 credito por geracao). Voce mantem o curriculo base intocado e cada otimizacao vira uma versao salva no historico.",
  },
];

export function FAQSection() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = ensureGsap();
    if (!ctx || !root.current) return;
    const { gsap, ScrollTrigger } = ctx;
    const ownTriggers: InstanceType<typeof ScrollTrigger>[] = [];

    const t = gsap.from(root.current.querySelectorAll(".faq-item"), {
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.06,
      ease: "power2.out",
      scrollTrigger: {
        trigger: root.current,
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
      <div className="mx-auto max-w-2xl px-6">
        <header className="mb-12 space-y-2 text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-primary">
            Perguntas frequentes
          </p>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
            Tudo o que voce precisa saber
          </h2>
        </header>

        <Accordion>
          {FAQS.map((f) => (
            <AccordionItem
              key={f.q}
              value={f.q}
              className="faq-item border-b"
            >
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent>
                <p className="text-sm text-muted-foreground">{f.a}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
