import { Footer } from "@/components/landing/Footer";

export default function TermosPage() {
  return (
    <>
      <article className="mx-auto max-w-2xl space-y-6 px-6 pb-12 pt-32">
        <header className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Termos de uso
          </p>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">
            Termos e condicoes do servico
          </h1>
          <p className="text-sm text-muted-foreground">
            Esta pagina e um placeholder. Termos completos serao publicados
            antes do lancamento.
          </p>
        </header>

        <section className="space-y-3 text-sm leading-relaxed">
          <p>
            Ao usar o Aprova voce concorda em fornecer informacoes verdadeiras
            sobre sua trajetoria profissional. O Aprova nao garante contratacao
            — apenas otimiza a apresentacao do seu curriculo para sistemas ATS.
          </p>
          <p>
            Os pagamentos sao unitarios e nao reembolsaveis apos a geracao da
            analise. Voce pode cancelar sua conta a qualquer momento.
          </p>
        </section>
      </article>
      <Footer />
    </>
  );
}
