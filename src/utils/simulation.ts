import type { SimulationFormData } from '@/components/data/simulation'

import { parseCurrency } from './currency'

export function calcMonthlySaving(data: SimulationFormData) {
  return (
    parseCurrency(data.income) -
    parseCurrency(data.expenses) -
    parseCurrency(data.debts)
  )
}

export function calcMonthlyRequired(goalAmount: string, goalDeadline: string) {
  const deadlineInMonths = Number(goalDeadline)

  if (!Number.isFinite(deadlineInMonths) || deadlineInMonths <= 0) {
    return 0
  }

  return parseCurrency(goalAmount) / deadlineInMonths
}
