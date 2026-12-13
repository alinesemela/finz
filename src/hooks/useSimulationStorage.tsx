import { useCallback } from 'react'

import {
  type SimulationFormData,
  type SimulationRecord,
} from '@/components/data/simulation'

const LOCAL_STORAGE_KEY = 'simulation-data'

function readSimulations(): SimulationRecord[] {
  try {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (!storage) {
      return []
    }
    const parsed: unknown = JSON.parse(storage)
    return Array.isArray(parsed) ? (parsed as SimulationRecord[]) : []
  } catch {
    return []
  }
}

function writeSimulations(records: SimulationRecord[]) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(records))
}

/** Fachada sem estado para o histórico persistido no navegador. */
export const useSimulationStorage = () => {
  const saveFormData = useCallback((formData: SimulationFormData) => {
    // O id compõe a URL do resultado e identifica o registro para atualizações.
    const id = crypto.randomUUID()
    const record: SimulationRecord = {
      ...formData,
      id,
      createdAt: new Date().toISOString(),
    }

    const savedData = readSimulations()
    writeSimulations([...savedData, record])

    return id
  }, [])

  const getFormData = useCallback((id: string) => {
    const savedData = readSimulations()
    return savedData.find((record) => record.id === id) || null
  }, [])

  const getSimulations = useCallback(() => {
    return readSimulations()
  }, [])

  const updateSimulation = useCallback((id: string, data: SimulationRecord) => {
    // Preserva a ordem do histórico e substitui somente o registro solicitado.
    const savedData = readSimulations()
    const updated = savedData.map((record) =>
      record.id === id ? { ...data } : record,
    )

    writeSimulations(updated)
  }, [])

  const deleteSimulation = useCallback((id: string) => {
    const savedData = readSimulations()
    writeSimulations(savedData.filter((record) => record.id !== id))
  }, [])

  return {
    saveFormData,
    getFormData,
    getSimulations,
    updateSimulation,
    deleteSimulation,
  }
}
