import { Footer } from "@/components/landing/Footer";

export default function PrivacidadePage() {
  return (
    <>
      <article className="mx-auto max-w-2xl space-y-6 px-6 pb-12 pt-32">
        <header className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Politica de privacidade
          </p>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">
            Como cuidamos dos seus dados
          </h1>
          <p className="text-sm text-muted-foreground">
            Esta pagina e um placeholder. Conteudo completo sera publicado antes
            do lancamento.
          </p>
        </header>

        <section className="space-y-3 text-sm leading-relaxed">
          <p>
            O Aprova coleta apenas as informacoes necessarias para gerar seu
            curriculo e analise de compatibilidade ATS. Os dados sao
            armazenados em infraestrutura segura (Supabase) e nunca sao
            compartilhados com terceiros para fins de marketing.
          </p>
          <p>
            Voce pode excluir sua conta e todos os dados a qualquer momento. Em
            duvida, entre em contato pelo email de suporte.
          </p>
        </section>
      </article>
      <Footer />
    </>
  );
}
