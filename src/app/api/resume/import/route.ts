import { NextResponse } from "next/server";
import mammoth from "mammoth";
import { PDFParse } from "pdf-parse";
import { createClient } from "@/lib/supabase/server";
import { callGeminiJSON } from "@/lib/gemini";
import type { ResumeContent } from "@/types";

export const maxDuration = 30;
export const dynamic = "force-dynamic";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
const ALLOWED_EXT = new Set(["pdf", "docx"]);

function bad(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

async function extractText(file: File, ext: string): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();

  if (ext === "pdf") {
    const parser = new PDFParse({ data: new Uint8Array(arrayBuffer) });
    try {
      const result = await parser.getText();
      return result.text ?? "";
    } finally {
      await parser.destroy().catch(() => {});
    }
  }

  const { value } = await mammoth.extractRawText({
    buffer: Buffer.from(arrayBuffer),
  });
  return value ?? "";
}

function buildPrompt(text: string): string {
  return `Voce e um especialista em curriculos profissionais brasileiros.

Analise o texto de curriculo abaixo e retorne um JSON estruturado.
Preserve as informacoes originais sem inventar dados.
Para campos nao encontrados use string vazia ou array vazio.
Converta datas para formato MM/AAAA quando possivel.
Gere um id unico para cada item de lista (use strings como "exp-1", "edu-1", "skill-1" etc).

TEXTO DO CURRICULO:
${text}

Retorne APENAS o JSON valido abaixo, sem texto adicional, sem markdown, sem cercas de codigo:

{
  "personal": {
    "name": "",
    "email": "",
    "phone": "",
    "location": "",
    "linkedin": "",
    "website": "",
    "summary": ""
  },
  "experience": [
    {
      "id": "exp-1",
      "company": "",
      "role": "",
      "start": "",
      "end": "",
      "current": false,
      "description": "",
      "bullets": []
    }
  ],
  "education": [
    {
      "id": "edu-1",
      "institution": "",
      "degree": "",
      "field": "",
      "start": "",
      "end": ""
    }
  ],
  "skills": [
    {
      "id": "skill-1",
      "category": "",
      "items": []
    }
  ],
  "languages": [
    {
      "id": "lang-1",
      "language": "",
      "level": ""
    }
  ],
  "certifications": [],
  "ats_analysis": {
    "keywords_found": [],
    "keywords_missing": [],
    "gaps_by_section": {}
  }
}`;
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return bad("Nao autenticado", 401);

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return bad("Formato de requisicao invalido");
  }

  const fileEntry = formData.get("file");
  if (!fileEntry || typeof fileEntry === "string" || !(fileEntry instanceof File)) {
    return bad("Nenhum arquivo enviado");
  }
  const file = fileEntry;

  if (file.size > MAX_BYTES) {
    return bad("O arquivo e muito grande. Limite: 5MB.");
  }
  if (file.size === 0) {
    return bad("Arquivo vazio.");
  }

  const ext = (file.name.split(".").pop() ?? "").toLowerCase();
  if (!ALLOWED_MIME.has(file.type) || !ALLOWED_EXT.has(ext)) {
    return bad("Formato nao suportado. Envie um arquivo PDF ou DOCX.");
  }

  let text: string;
  try {
    text = await extractText(file, ext);
  } catch (err) {
    console.error("[import] extract error", err);
    return bad("Falha ao ler o arquivo. Verifique se nao esta corrompido.", 500);
  }

  if (text.trim().length < 50) {
    return bad(
      "Nao foi possivel extrair texto deste arquivo. O PDF pode ser uma imagem escaneada.",
    );
  }

  try {
    const content = await callGeminiJSON<ResumeContent>(buildPrompt(text));
    return NextResponse.json({ content });
  } catch (err) {
    console.error("[import] gemini error", err);
    return bad("Erro ao processar o arquivo com IA. Tente novamente.", 500);
  }
}
