import { useCallback, useEffect, useRef, useState } from 'react'

import { buildAIPrompt } from '@/components/data/aiPrompt'
import { useSimulationStorage } from '@/hooks/useSimulationStorage'
import { getInsight } from '@/services/aiService'
import type { InsightData } from '@/services/InsightData'

interface InsightState {
  simulationId: string
  insight: InsightData | null
  isLoading: boolean
  error: string | null
}

/** Busca o insight uma vez, reutilizando a versão previamente salva quando existe. */
export const useInsight = (id: string) => {
  const isRequestPending = useRef(false)
  const activeIdRef = useRef(id)
  const { getFormData, updateSimulation } = useSimulationStorage()

  const [state, setState] = useState<InsightState>(() => ({
    simulationId: id,
    insight: getFormData(id)?.insight ?? null,
    isLoading: false,
    error: null,
  }))

  if (state.simulationId !== id) {
    setState({
      simulationId: id,
      insight: getFormData(id)?.insight ?? null,
      isLoading: false,
      error: null,
    })
  }

  useEffect(() => {
    activeIdRef.current = id
    isRequestPending.current = false
  }, [id])

  // Necessário o uso do useCallback pois temos que colocar essa função
  // Como array de dependências do useEffect
  const fetchInsight = useCallback(
    async (simulationId: string) => {
      const simulation = getFormData(simulationId)

      if (!simulation) {
        setState((prev) => ({
          ...prev,
          simulationId,
          isLoading: false,
          error: 'Simulação não encontrada.',
        }))
        return
      }

      isRequestPending.current = true
      setState((prev) => ({
        ...prev,
        simulationId,
        isLoading: true,
        error: null,
      }))

      try {
        const prompt = buildAIPrompt(simulation)
        const data = await getInsight(prompt)

        updateSimulation(simulationId, {
          ...simulation,
          insight: data,
        })

        if (activeIdRef.current === simulationId) {
          setState({
            simulationId,
            insight: data,
            isLoading: false,
            error: null,
          })
        }
      } catch (err) {
        if (activeIdRef.current === simulationId) {
          setState((prev) => ({
            ...prev,
            simulationId,
            isLoading: false,
            error:
              err instanceof Error
                ? err.message
                : 'Erro ao gerar o diagnóstico. Tente novamente.',
          }))
        }
      } finally {
        if (activeIdRef.current === simulationId) {
          isRequestPending.current = false
        }
      }
    },
    [getFormData, updateSimulation],
  )

  useEffect(() => {
    // Evita loop infinito de requisições para a API do Gemini
    if (
      state.insight ||
      state.isLoading ||
      state.error ||
      isRequestPending.current
    ) {
      return
    }

    void fetchInsight(id)
  }, [id, state.insight, state.isLoading, state.error, fetchInsight])

  return {
    insight: state.insight,
    isLoading: state.isLoading,
    error: state.error,
    fetchInsight,
  }
}
