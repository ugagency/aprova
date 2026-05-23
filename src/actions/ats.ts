"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { callGemini, callGeminiJSON } from "@/lib/gemini";
import { isDevBypassActive } from "@/lib/ats-flags";
import type { ATSAnalysis, CareerAnalysis, ResumeContent } from "@/types";

interface ATSResult {
  ats_score: number;
  ats_analysis: ATSAnalysis;
  content: ResumeContent;
}

function buildATSPrompt(content: ResumeContent, jobDescription: string): string {
  return `Voce e um especialista em recrutamento e sistemas ATS (Applicant Tracking System).

Analise o curriculo abaixo em relacao a descricao da vaga fornecida.

CURRICULO (JSON):
${JSON.stringify(content, null, 2)}

DESCRICAO DA VAGA:
${jobDescription}

Retorne APENAS o JSON abaixo, sem texto adicional, sem markdown, sem cercas de codigo:

{
  "ats_score": 73,
  "ats_analysis": {
    "keywords_found": ["python", "api rest", "sql"],
    "keywords_missing": ["docker", "kubernetes", "aws"],
    "gaps_by_section": {
      "experience": "Descricao do gap na experiencia",
      "skills": "Descricao do gap em habilidades",
      "summary": "Descricao do gap no resumo"
    }
  },
  "content": {
    "personal": { "name": "", "email": "", "phone": "", "location": "", "linkedin": "", "website": "", "summary": "" },
    "experience": [],
    "education": [],
    "skills": [],
    "languages": [],
    "certifications": [],
    "ats_analysis": { "keywords_found": [], "keywords_missing": [], "gaps_by_section": {} }
  }
}

REGRAS para o campo content:
- Incorporar keywords da vaga naturalmente nas descricoes
- Reescrever bullets para destacar conquistas relevantes
- Atualizar summary mencionando habilidades-chave da vaga
- NAO inventar experiencias, formacoes ou habilidades inexistentes
- Manter TODAS as informacoes originais — apenas reformular e priorizar
- Se uma keyword da vaga ja existe com nome diferente, incluir a versao da vaga
- Preservar IDs de todos os itens de lista (id: "exp-1", "edu-1" etc) do curriculo original

CALCULO do ats_score (0-100):
- 80-100: curriculo altamente compativel
- 60-79: boa compatibilidade, alguns gaps
- 40-59: media, varios requisitos ausentes
- 0-39: baixa compatibilidade

Seja preciso nos gaps. Nao invente keywords que nao estao na descricao da vaga.`;
}

export async function generateATSVersion(
  baseResumeId: string,
  jobDescription: string,
): Promise<{ id: string } | { error: string; code?: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: resume, error: resumeError } = await supabase
    .from("resumes")
    .select("*")
    .eq("id", baseResumeId)
    .eq("user_id", user.id)
    .eq("is_base", true)
    .single();

  if (resumeError || !resume) {
    return { error: "Curriculo nao encontrado.", code: "NOT_FOUND" };
  }

  const bypass = isDevBypassActive();
  let currentCredits = 0;

  if (!bypass) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("credits")
      .eq("id", user.id)
      .single();

    if (!profile || profile.credits < 1) {
      return { error: "Creditos insuficientes.", code: "NO_CREDITS" };
    }
    currentCredits = profile.credits;
  }

  let result: ATSResult;
  try {
    result = await callGeminiJSON<ATSResult>(
      buildATSPrompt(resume.content as ResumeContent, jobDescription),
    );
  } catch (err) {
    console.error("[ats] gemini error", err);
    return { error: "Erro ao processar com IA. Tente novamente.", code: "AI_ERROR" };
  }

  const ats_score = Math.max(0, Math.min(100, Math.round(result.ats_score ?? 0)));

  const atsContent: ResumeContent = {
    ...result.content,
    ats_analysis: result.ats_analysis,
  };

  const { data: newResume, error: insertError } = await supabase
    .from("resumes")
    .insert({
      user_id: user.id,
      title: `${resume.title} — ATS`,
      is_base: false,
      parent_id: baseResumeId,
      job_description: jobDescription,
      ats_score,
      content: atsContent,
      template_id: resume.template_id,
    })
    .select("id")
    .single();

  if (insertError || !newResume) {
    console.error("[ats] insert error", insertError);
    return { error: "Erro ao salvar resultado. Tente novamente." };
  }

  // Debito de credito (apenas se nao bypass).
  // Read-then-update; Sprint 9 vai trocar por RPC atomica quando o Stripe entrar.
  if (!bypass) {
    await supabase
      .from("profiles")
      .update({ credits: currentCredits - 1 })
      .eq("id", user.id);

    await supabase.from("transactions").insert({
      user_id: user.id,
      type: "ats_generation",
      credits_delta: -1,
      resume_id: newResume.id,
    });
  }

  revalidatePath("/historico");
  revalidatePath("/dashboard");
  revalidatePath(`/editor/${baseResumeId}`);

  return { id: newResume.id };
}

function buildCoverLetterPrompt(
  content: ResumeContent,
  companyName: string,
  jobDescription: string,
): string {
  const name = content.personal.name || "Candidato";
  const summary = content.personal.summary || "";
  const lastRole = content.experience[0]?.role || "";
  const lastCompany = content.experience[0]?.company || "";
  const topSkills = content.skills
    .flatMap((g) => g.items)
    .slice(0, 6)
    .join(", ");

  return `Voce e um especialista em redacao de cartas de apresentacao profissionais em portugues brasileiro.

Escreva uma carta de apresentacao para ${name} que esta se candidatando a uma vaga na empresa ${companyName}.

DADOS DO CANDIDATO:
- Nome: ${name}
- Cargo/area atual: ${lastRole}${lastCompany ? ` na ${lastCompany}` : ""}
- Resumo: ${summary || "nao informado"}
- Principais habilidades: ${topSkills || "nao informado"}

DESCRICAO DA VAGA:
${jobDescription || "nao informada"}

INSTRUCOES:
- Escrever 3 a 4 paragrafos
- Tom: profissional, direto e autentico — sem linguagem robotica ou corporativa generica
- Paragrafo 1: apresentacao e interesse genuino na empresa ${companyName}
- Paragrafo 2: experiencias e habilidades mais relevantes para esta vaga especifica
- Paragrafo 3: fit com a empresa e motivacao (baseado no que a vaga revela)
- Paragrafo 4 (curto): chamada para acao — disponibilidade para entrevista
- NAO usar "Prezado(a) Recrutador(a)" — iniciar com "Prezados," ou o nome da empresa
- NAO inventar informacoes nao presentes nos dados do candidato
- NAO usar cliches: "pessoa dinamica", "trabalho em equipe", "proativo"
- Finalizar com "Atenciosamente," seguido do nome do candidato
- Retornar APENAS o texto da carta, sem titulo, sem campos como "Para:" ou "De:", sem markdown`;
}

function cleanLetterText(raw: string): string {
  return raw
    .replace(/^#+\s.*/gm, "")
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .replace(/^\s*[-*]\s+/gm, "")
    .trim();
}

function buildCareerPrompt(content: ResumeContent): string {
  const name = content.personal?.name || "Candidato";
  const summary = content.personal?.summary || "";
  const experience = content.experience ?? [];
  const skills = content.skills ?? [];
  const education = content.education ?? [];
  const languages = content.languages ?? [];

  const expText = experience
    .map(
      (e) =>
        `- ${e.role} na ${e.company} (${e.start} a ${e.current ? "atual" : e.end}): ${e.description}`,
    )
    .join("\n");

  const skillsText = skills
    .map((g) => `${g.category}: ${g.items.join(", ")}`)
    .join("\n");

  const eduText = education
    .map((e) => `${e.degree} em ${e.field} - ${e.institution}`)
    .join("\n");

  const langText = languages
    .map((l) => `${l.language} (${l.level})`)
    .join(", ");

  return `Voce e um especialista em orientacao de carreira e mercado de trabalho brasileiro.

Analise o perfil profissional abaixo e recomende os cargos mais compativeis.

PERFIL:
Nome: ${name}
Resumo: ${summary || "nao informado"}

EXPERIENCIAS:
${expText || "nenhuma informada"}

HABILIDADES:
${skillsText || "nenhuma informada"}

FORMACAO:
${eduText || "nao informada"}

IDIOMAS: ${langText || "nao informado"}

Retorne APENAS o JSON abaixo, sem texto adicional, sem markdown, sem cercas de codigo:

{
  "summary": "Paragrafo de 2-3 frases descrevendo o perfil geral e momento de carreira",
  "profile_level": "Ex: Desenvolvedor Junior com perfil para transicao para Pleno",
  "strongest_skills": ["skill1", "skill2", "skill3", "skill4", "skill5"],
  "recommendations": [
    {
      "title": "Nome exato do cargo no mercado brasileiro",
      "area": "Area de atuacao (ex: Tecnologia, Marketing, Design, Dados)",
      "fit": "alto",
      "fit_score": 87,
      "why_fits": [
        "Razao concreta 1 baseada no perfil",
        "Razao concreta 2 baseada no perfil"
      ],
      "missing": [
        "O que falta para fit perfeito (pode ser array vazio se fit alto)"
      ],
      "next_step": "Uma acao concreta e especifica para aumentar o fit com este cargo"
    }
  ]
}

REGRAS:
- Recomendar entre 6 e 8 cargos
- Distribuir: 2-3 com fit "alto", 2-3 com fit "medio", 1-2 com fit "desenvolvimento"
- fit_score: alto = 70-95, medio = 45-69, desenvolvimento = 20-44
- Cargos devem ser reais e especificos do mercado brasileiro (nao genericos)
- NAO recomendar cargos sem qualquer relacao com o perfil
- why_fits: baseado em evidencias reais do curriculo (nao elogios genericos)
- missing: especifico e acionavel (nao "mais experiencia" — dizer qual)
- next_step: acao concreta (curso especifico, projeto, certificacao, etc)
- Se perfil for muito iniciante: incluir cargos de entrada reais
- Se perfil for senior: incluir cargos de lideranca e especializacao
- Usar nomes de cargos como aparecem em vagas reais no LinkedIn Brasil`;
}

export async function generateCareerRecommendations(
  resumeId: string,
): Promise<{ analysis: CareerAnalysis } | { error: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: resume } = await supabase
    .from("resumes")
    .select("content, is_base")
    .eq("id", resumeId)
    .eq("user_id", user.id)
    .single();

  if (!resume) return { error: "Curriculo nao encontrado." };
  if (!resume.is_base)
    return { error: "Analise disponivel apenas para curriculos base." };

  const content = resume.content as ResumeContent;

  const hasContent =
    Boolean(content.personal?.name) ||
    (content.experience?.length ?? 0) > 0 ||
    (content.skills?.length ?? 0) > 0;

  if (!hasContent) {
    return {
      error:
        "Adicione suas experiencias e habilidades ao curriculo antes de analisar.",
    };
  }

  try {
    const analysis = await callGeminiJSON<CareerAnalysis>(
      buildCareerPrompt(content),
    );
    return { analysis };
  } catch (err) {
    console.error("[career] gemini error", err);
    return { error: "Erro ao processar com IA. Tente novamente." };
  }
}

export async function generateCoverLetter(
  resumeId: string,
  companyName: string,
  jobDescription: string,
): Promise<{ text: string } | { error: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  if (!companyName.trim()) {
    return { error: "Informe o nome da empresa." };
  }

  const { data: resume, error: resumeError } = await supabase
    .from("resumes")
    .select("*")
    .eq("id", resumeId)
    .eq("user_id", user.id)
    .single();

  if (resumeError || !resume) {
    return { error: "Curriculo nao encontrado." };
  }

  try {
    const raw = await callGemini(
      buildCoverLetterPrompt(
        resume.content as ResumeContent,
        companyName.trim(),
        jobDescription.trim(),
      ),
    );
    return { text: cleanLetterText(raw) };
  } catch (err) {
    console.error("[cover-letter] gemini error", err);
    return { error: "Erro ao gerar a carta. Tente novamente." };
  }
}
