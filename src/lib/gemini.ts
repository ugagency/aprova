const GEMINI_MODEL = "gemini-2.5-flash";
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

type GeminiResponse = {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string }> };
    finishReason?: string;
  }>;
  promptFeedback?: { blockReason?: string };
  error?: { message?: string };
};

type GenerationConfig = {
  responseMimeType?: string;
  maxOutputTokens?: number;
  thinkingConfig?: { thinkingBudget: number };
};

type GeminiBody = {
  contents: Array<{ role: string; parts: Array<{ text: string }> }>;
  systemInstruction?: { parts: Array<{ text: string }> };
  generationConfig?: GenerationConfig;
};

function buildBody(prompt: string, systemInstruction?: string, json = false): GeminiBody {
  const body: GeminiBody = {
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: {
      maxOutputTokens: 8192,
      // Desliga o "thinking" do 2.5-flash: para saidas estruturadas o
      // raciocinio interno consome o orcamento de tokens e a resposta
      // volta vazia/truncada. Sem thinking a saida e mais rapida e confiavel.
      thinkingConfig: { thinkingBudget: 0 },
    },
  };
  if (systemInstruction) {
    body.systemInstruction = { parts: [{ text: systemInstruction }] };
  }
  if (json) {
    body.generationConfig!.responseMimeType = "application/json";
  }
  return body;
}

async function fetchGemini(body: GeminiBody): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY nao configurada");

  const res = await fetch(`${GEMINI_ENDPOINT}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = (await res.json()) as GeminiResponse;

  if (!res.ok) {
    throw new Error(`Gemini API ${res.status}: ${data.error?.message ?? "erro desconhecido"}`);
  }

  if (data.promptFeedback?.blockReason) {
    throw new Error(`Gemini bloqueou o conteudo: ${data.promptFeedback.blockReason}`);
  }

  const candidate = data.candidates?.[0];
  const text = candidate?.content?.parts
    ?.map((p) => p.text ?? "")
    .join("")
    .trim();

  if (!text) {
    const reason = candidate?.finishReason ?? "desconhecido";
    throw new Error(`Gemini retornou resposta vazia (finishReason: ${reason})`);
  }

  return text;
}

export async function callGemini(prompt: string, systemInstruction?: string): Promise<string> {
  return fetchGemini(buildBody(prompt, systemInstruction, false));
}

export async function callGeminiJSON<T>(prompt: string, systemInstruction?: string): Promise<T> {
  const text = await fetchGemini(buildBody(prompt, systemInstruction, true));
  const clean = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```\s*$/i, "")
    .trim();
  try {
    return JSON.parse(clean) as T;
  } catch {
    throw new Error(`Falha ao parsear JSON do Gemini: ${clean.slice(0, 200)}`);
  }
}
