import type { InsightData } from './InsightData'

interface GeminiResponse {
  candidates: {
    content: {
      parts: { text: string }[]
    }
  }[]
}

const API_KEY = String(import.meta.env.VITE_GEMINI_API_KEY)
const MODEL_NAME = import.meta.env.VITE_GEMINI_MODEL || 'gemini-3.6-flash'
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`

const callGeminiAPI = async (prompt: string) => {
  if (!API_KEY || API_KEY === 'undefined') {
    throw new Error('A chave da API do Gemini não foi configurada.')
  }

  const requestBody = JSON.stringify({
    contents: [{ parts: [{ text: prompt }] }],
  })

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const response = await fetch(GEMINI_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: requestBody,
    })

    if (response.ok) {
      return (await response.json()) as GeminiResponse
    }

    if (response.status !== 429 && response.status !== 503) {
      throw new Error(`Erro na requisição: ${response.status}`)
    }

    if (attempt < 2) {
      await new Promise((resolve) => setTimeout(resolve, 1000 * 2 ** attempt))
    }
  }

  throw new Error('O serviço do Gemini está temporariamente indisponível.')
}

export const getInsight = async (prompt: string) => {
  const response = await callGeminiAPI(prompt)
  const json = response.candidates[0].content.parts[0].text
  return JSON.parse(json) as InsightData
}

export const getChatResponse = async (prompt: string) => {
  const response = await callGeminiAPI(prompt)
  return response.candidates[0].content.parts[0].text
}
