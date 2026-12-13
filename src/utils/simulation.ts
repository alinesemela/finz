import type { SimulationFormData } from '@/components/data/simulation'

import { formatBRL, parseCurrency } from './currency.ts'

export interface BudgetDiagnosis {
  message: string
  tip: string
}

export function calcMonthlySaving(data: SimulationFormData) {
  // Lazer também entra como despesa: o resultado representa a sobra real mensal.
  return (
    parseCurrency(data.income) -
    parseCurrency(data.expenses) -
    parseCurrency(data.debts)
  )
}

export function calcMonthlyRequired(goalAmount: string, goalDeadline: string) {
  // Evita divisão por zero ou valores inválidos vindos de uma URL/registro antigo.
  const deadlineInMonths = Number(goalDeadline)

  if (!Number.isFinite(deadlineInMonths) || deadlineInMonths <= 0) {
    return 0
  }

  return parseCurrency(goalAmount) / deadlineInMonths
}

export function formatDeadline(goalDeadline: string | number) {
  const months = Number(goalDeadline)
  if (!Number.isFinite(months) || months <= 0) {
    return '0 meses'
  }
  return `${months} ${months === 1 ? 'mês' : 'meses'}`
}

export function getDeadlineMessage(months: number) {
  if (!Number.isFinite(months) || months <= 0) {
    return 'Defina um prazo em meses para acompanhar seu progresso.'
  }

  if (months < 6) {
    return `Piscou, chegou! Em ${months} ${months === 1 ? 'mês' : 'meses'} o objetivo já é seu de verdade.`
  }

  if (months > 6) {
    return `Devagar e sempre! Mantendo o plano, seu sonho tá garantido em ${months} meses.`
  }

  return `Foco no objetivo! O plano está traçado para durar ${months} meses.`
}

export function getBudgetDiagnosis(
  monthlySaving: number,
  leisureBudget: number,
  monthlyRequired: number,
  goalAmount: number,
): BudgetDiagnosis {
  // Três cenários: sobra suficiente, ajuste apenas no lazer, ou prazo inviável.
  if (monthlySaving >= monthlyRequired) {
    return {
      message:
        'Show de bola! Suas contas estão organizadas e você consegue guardar esse valor tranquilamente todo mês sem passar aperto no rolê. Só vai!',
      tip: 'Se quiser acelerar e conquistar o objetivo antes, que tal guardar um pouquinho a mais?',
    }
  }

  if (monthlySaving + leisureBudget >= monthlyRequired) {
    const difference = monthlyRequired - monthlySaving

    return {
      message:
        'Quase lá! Para essa meta dar certo, você vai precisar dar uma maneirada no ralo da grana (lazer/iFood). Trocar uns 3 deliveries por mês por comida em casa já resolve!',
      tip: `Economizar ${formatBRL(difference)} nas saídas vai garantir que você conquiste a meta sem culpa.`,
    }
  }

  const availableWithoutLeisure = monthlySaving + leisureBudget
  const suggestedDeadline =
    availableWithoutLeisure > 0
      ? Math.ceil(goalAmount / availableWithoutLeisure)
      : null

  return {
    message:
      'Eita! Essa meta ficou um pouco pesada para o seu orçamento atual. Não desiste! Que tal aumentar o prazo em mais alguns meses para a parcela caber de verdade no seu bolso?',
    tip: suggestedDeadline
      ? `Aumentando o prazo para ${suggestedDeadline} meses, você conquista o sonho sem zerar a conta.`
      : 'Antes de definir um novo prazo, vale rever as despesas fixas para abrir espaço no orçamento.',
  }
}
