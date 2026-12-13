import { CircleHelp, SendHorizontal, Sparkles } from 'lucide-react'
import { type FormEvent, useEffect, useRef, useState } from 'react'

import type { ChatMessage } from '@/components/data/simulation'
import { useSimulationStorage } from '@/hooks/useSimulationStorage'
import { getChatResponse } from '@/services/aiService'
import type { InsightData } from '@/services/InsightData'

import { Content } from './Content'

interface InsightChatProps {
  simulationId: string
  insight: InsightData
}

export function InsightChat({ simulationId, insight }: InsightChatProps) {
  const { getFormData, updateSimulation } = useSimulationStorage()
  const [messages, setMessages] = useState<ChatMessage[]>(
    () => getFormData(simulationId)?.messages ?? [],
  )
  const [question, setQuestion] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Mantém a última pergunta/resposta visível após cada atualização do chat.
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isLoading])

  const persist = (nextMessages: ChatMessage[]) => {
    // Mensagens pertencem ao mesmo registro do insight, nunca a um estado global.
    const simulation = getFormData(simulationId)
    if (simulation)
      updateSimulation(simulationId, { ...simulation, messages: nextMessages })
  }

  const sendQuestion = async (content: string) => {
    const simulation = getFormData(simulationId)

    if (!simulation || !content || isLoading) return

    const alreadyAppended =
      messages[messages.length - 1]?.author === 'user' &&
      messages[messages.length - 1]?.content === content

    const baseHistory = alreadyAppended ? messages.slice(0, -1) : messages
    const messagesWithQuestion: ChatMessage[] = alreadyAppended
      ? messages
      : [
          ...messages,
          {
            author: 'user',
            content,
            createdAt: new Date().toISOString(),
          },
        ]

    const history = baseHistory
      // O histórico textual é enviado para o Gemini responder dentro do contexto.
      .map(
        ({ author, content: message }) =>
          `${author === 'user' ? 'Usuário' : 'FinZ'}: ${message}`,
      )
      .join('\n')

    if (!alreadyAppended) {
      setMessages(messagesWithQuestion)
      persist(messagesWithQuestion)
      setQuestion('')
    }

    setError(null)
    setIsLoading(true)

    try {
      const answer = await getChatResponse(
        `Você é o FinZ, educador financeiro brasileiro. Responda em português do Brasil com clareza, objetividade e sem julgamentos. Baseie-se no insight e no histórico para manter contexto e não repetir recomendações. Simulação: objetivo "${simulation.goalName}", valor R$ ${simulation.goalAmount}, prazo ${simulation.goalDeadline} meses, renda R$ ${simulation.income}, custos fixos R$ ${simulation.expenses}, lazer R$ ${simulation.debts}. Insight: diagnóstico: ${insight.diagnostico}; plano: ${insight.planoAcao.join('; ')}; conselho: ${insight.conselhoSincericidio}. Histórico: ${history || 'sem perguntas anteriores'}. Nova pergunta: ${content}`,
      )
      const nextMessages: ChatMessage[] = [
        ...messagesWithQuestion,
        {
          author: 'assistant',
          content: answer,
          createdAt: new Date().toISOString(),
        },
      ]
      setMessages(nextMessages)
      persist(nextMessages)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Não foi possível responder agora. Tente novamente.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    await sendQuestion(question.trim())
  }

  const lastUserMessage =
    messages[messages.length - 1]?.author === 'user'
      ? messages[messages.length - 1].content
      : null

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
        <Content insight={insight} />

        {messages.map((message, index) => (
          <section
            key={`${message.createdAt}-${index}`}
            className="border-border mt-5 border-t pt-4"
          >
            <div className="mb-2 flex items-center gap-1.5">
              {message.author === 'user' ? (
                <CircleHelp className="text-primary size-3.5" />
              ) : (
                <Sparkles className="text-primary size-3.5" />
              )}
              <span className="text-primary text-xs font-semibold">
                {message.author === 'user' ? 'Você' : 'Resposta da IA'}
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-wrap">
              {message.content}
            </p>
          </section>
        ))}

        {isLoading && (
          <p className="text-muted-foreground border-border mt-5 border-t pt-4 text-sm">
            FinZ está pensando...
          </p>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="border-border flex shrink-0 items-center gap-2 border-t px-5 py-4"
      >
        <label className="sr-only" htmlFor={`question-${simulationId}`}>
          Sua pergunta
        </label>
        <input
          id={`question-${simulationId}`}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Qual é sua dúvida sobre sua simulação?"
          className="border-border bg-input focus:ring-primary min-w-0 flex-1 rounded-lg border px-3 py-2 text-xs outline-none focus:ring-2"
        />
        <button
          type="submit"
          disabled={!question.trim() || isLoading}
          aria-label="Enviar pergunta"
          className="bg-primary text-primary-foreground flex size-9 shrink-0 items-center justify-center rounded-lg transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <SendHorizontal className="size-4" />
        </button>
      </form>
      {error && (
        <div className="flex items-center justify-between gap-2 px-5 pb-3 text-xs text-red-500">
          <span>{error}</span>
          {lastUserMessage && (
            <button
              type="button"
              onClick={() => void sendQuestion(lastUserMessage)}
              className="text-primary shrink-0 cursor-pointer font-semibold underline"
            >
              Tentar novamente
            </button>
          )}
        </div>
      )}
    </div>
  )
}
