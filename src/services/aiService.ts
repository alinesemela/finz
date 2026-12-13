import type { InsightData } from './InsightData'

interface GeminiResponse {
  candidates?: {
    content?: {
      parts?: { text?: string }[]
    }
  }[]
  error?: {
    message?: string
  }
}

const env = import.meta.env as Record<string, string | undefined> | undefined
const API_KEY = (env?.VITE_GEMINI_API_KEY ?? '').trim()
const MODEL_NAME = (env?.VITE_GEMINI_MODEL || 'gemini-3.6-flash').trim()
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent`

const VALID_STATUSES = new Set<InsightData['status']>([
  'verde',
  'amarelo',
  'vermelho',
])

export function parseInsightResponse(rawText: string): InsightData {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim()

  let parsed: unknown
  try {
    parsed = JSON.parse(cleaned)
  } catch {
    throw new Error(
      'A IA retornou uma resposta em formato inesperado. Tente novamente.',
    )
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Resposta de diagnóstico inválida.')
  }

  const candidate = parsed as Partial<InsightData>
  if (
    !candidate.status ||
    !VALID_STATUSES.has(candidate.status) ||
    typeof candidate.diagnostico !== 'string' ||
    !Array.isArray(candidate.planoAcao) ||
    typeof candidate.conselhoSincericidio !== 'string'
  ) {
    throw new Error('O diagnóstico retornado está incompleto. Tente novamente.')
  }

  return {
    status: candidate.status,
    diagnostico: candidate.diagnostico,
    planoAcao: candidate.planoAcao.map((item) => String(item)),
    conselhoSincericidio: candidate.conselhoSincericidio,
  }
}

function extractGeminiText(response: GeminiResponse): string {
  const text = response.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? '')
    .join('')
    .trim()

  if (!text) {
    throw new Error('A IA não retornou conteúdo para esta solicitação.')
  }

  return text
}

/**
 * Executa a chamada compartilhada ao Gemini. Erros transitórios recebem até
 * três tentativas com espera exponencial; os demais são devolvidos de imediato.
 */
const callGeminiAPI = async (
  prompt: string,
  options?: { jsonMode?: boolean },
) => {
  if (!API_KEY || API_KEY === 'undefined') {
    throw new Error(
      'A chave da API do Gemini não foi configurada. Defina VITE_GEMINI_API_KEY no arquivo .env.',
    )
  }

  const requestBody = JSON.stringify({
    contents: [{ parts: [{ text: prompt }] }],
    ...(options?.jsonMode
      ? { generationConfig: { responseMimeType: 'application/json' } }
      : {}),
  })

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const response = await fetch(
      `${GEMINI_API_URL}?key=${encodeURIComponent(API_KEY)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: requestBody,
      },
    )

    if (response.ok) {
      return (await response.json()) as GeminiResponse
    }

    if (response.status !== 429 && response.status !== 503) {
      const errorPayload = (await response
        .json()
        .catch(() => null)) as GeminiResponse | null
      const details = errorPayload?.error?.message
      throw new Error(
        details
          ? `Erro na API do Gemini (${response.status}): ${details}`
          : `Erro na requisição: ${response.status}`,
      )
    }

    if (attempt < 2) {
      await new Promise((resolve) => setTimeout(resolve, 1000 * 2 ** attempt))
    }
  }

  throw new Error('O serviço do Gemini está temporariamente indisponível.')
}

export const getInsight = async (prompt: string) => {
  // O prompt exige JSON para que o componente possa renderizar campos tipados.
  const response = await callGeminiAPI(prompt, { jsonMode: true })
  return parseInsightResponse(extractGeminiText(response))
}

export const getChatResponse = async (prompt: string) => {
  const response = await callGeminiAPI(prompt)
  return extractGeminiText(response)
}
