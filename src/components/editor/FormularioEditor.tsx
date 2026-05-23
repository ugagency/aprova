"use client";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import type { ResumeContent } from "@/types";
import { CertificacoesSection } from "./sections/CertificacoesSection";
import { DadosPessoaisSection } from "./sections/DadosPessoaisSection";
import { ExperienciaSection } from "./sections/ExperienciaSection";
import { FormacaoSection } from "./sections/FormacaoSection";
import { HabilidadesSection } from "./sections/HabilidadesSection";
import { IdiomasSection } from "./sections/IdiomasSection";

export function FormularioEditor({
  content,
  onChange,
}: {
  content: ResumeContent;
  onChange: (content: ResumeContent) => void;
}) {
  function update<K extends keyof ResumeContent>(
    section: K,
    value: ResumeContent[K],
  ) {
    onChange({ ...content, [section]: value });
  }

  return (
    <Tabs defaultValue="dados" className="flex flex-col gap-4 md:flex-row">
      <TabsList className="h-auto flex-wrap justify-start md:w-56 md:flex-col md:items-stretch md:bg-transparent md:p-0">
        <TabsTrigger value="dados" className="md:justify-start">
          Dados Pessoais
        </TabsTrigger>
        <TabsTrigger value="experiencia" className="md:justify-start">
          Experiencia
        </TabsTrigger>
        <TabsTrigger value="formacao" className="md:justify-start">
          Formacao
        </TabsTrigger>
        <TabsTrigger value="habilidades" className="md:justify-start">
          Habilidades
        </TabsTrigger>
        <TabsTrigger value="idiomas" className="md:justify-start">
          Idiomas
        </TabsTrigger>
        <TabsTrigger value="certificacoes" className="md:justify-start">
          Certificacoes
        </TabsTrigger>
      </TabsList>

      <div className="min-w-0 flex-1">
        <TabsContent value="dados">
          <DadosPessoaisSection
            data={content.personal}
            onChange={(v) => update("personal", v)}
          />
        </TabsContent>
        <TabsContent value="experiencia">
          <ExperienciaSection
            data={content.experience}
            onChange={(v) => update("experience", v)}
          />
        </TabsContent>
        <TabsContent value="formacao">
          <FormacaoSection
            data={content.education}
            onChange={(v) => update("education", v)}
          />
        </TabsContent>
        <TabsContent value="habilidades">
          <HabilidadesSection
            data={content.skills}
            onChange={(v) => update("skills", v)}
          />
        </TabsContent>
        <TabsContent value="idiomas">
          <IdiomasSection
            data={content.languages}
            onChange={(v) => update("languages", v)}
          />
        </TabsContent>
        <TabsContent value="certificacoes">
          <CertificacoesSection
            data={content.certifications}
            onChange={(v) => update("certifications", v)}
          />
        </TabsContent>
      </div>
    </Tabs>
  );
}
