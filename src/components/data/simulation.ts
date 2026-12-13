import {
  BadgeDollarSign,
  BanknoteArrowDown,
  BanknoteCheck,
  CalendarClock,
  CreditCard,
  DollarSign,
  User,
  WalletCards,
} from 'lucide-react'

import type { InsightData } from '@/services/InsightData'
import { parseCurrency } from '@/utils/currency'

import type { FormStepProps } from '../features/Simulation/FormStep'

// Fonte única das perguntas: o formulário usa esta ordem e estes metadados visuais.
export const simulationFormStep = [
  {
    id: 'age',
    icon: User,
    title: '🎂 Quem é você no rolê?',
    question:
      'Pra começar, qual é a sua idade? Só pra gente afinar a nossa conversa.',
    inputProps: {
      type: 'number',
      placeholder: 'ex: 20',
      min: 16,
      max: 100,
    },
  },
  {
    id: 'income',
    icon: DollarSign,
    title: '💸 O Pix da salvação',
    question:
      'Quanto de grana cai na sua conta por mês? Vale salário de estágio, mesada, bicos ou ajuda da família.',
    inputProps: {
      placeholder: 'ex: 5.000,00',
      prefix: 'R$',
      maxLength: 12,
    },
  },
  {
    id: 'expenses',
    icon: CreditCard,
    title: '📑 Os boletos da realidade',
    question:
      'Quanto do seu dinheiro já tem destino certo logo que você recebe? (Coisas tipo aluguel, mensalidade da facul, passe de ônibus ou mercado)',
    inputProps: {
      placeholder: 'ex: 2.000,00',
      prefix: 'R$',
      maxLength: 12,
    },
  },
  {
    id: 'debts',
    icon: BanknoteArrowDown,
    title: '🍔 O ralo da grana',
    question:
      'Quanto você gasta (ou quer gastar) com diversão, iFood de madrugada, comprinhas online e saídas no fim de semana?',
    inputProps: {
      placeholder: 'ex: 500,00',
      prefix: 'R$',
      maxLength: 12,
    },
  },
  {
    id: 'spendingLeak',
    icon: BanknoteCheck,
    title: '🔍 Momento sincericídio',
    question:
      'Onde você acha que o seu dinheiro "some" mais rápido nas primeiras semanas do mês?',
    inputProps: {
      placeholder: 'ex: Seja honesto: rolês, frete grátis, doces ou lanches...',
      maxLength: 100,
    },
  },
  {
    id: 'goalName',
    icon: BadgeDollarSign,
    title: '🎯 Qual é o sonho da vez?',
    question: 'Se sobrar dinheiro, o que você quer fazer?',
    inputProps: {
      placeholder: 'ex: viajar no fim do ano, comprar um celular novo...',
      maxLength: 100,
    },
  },
  {
    id: 'goalAmount',
    icon: WalletCards,
    title: '💰 Custo do sonho',
    question:
      'De quanto a gente está falando? Qual o valor total desse seu objetivo?',
    inputProps: {
      placeholder: 'ex: 1.500,00',
      prefix: 'R$',
      maxLength: 12,
    },
  },
  {
    id: 'goalDeadline',
    icon: CalendarClock,
    title: '⏳ Pra quando é o plano?',
    question: 'Em quantos meses você quer conquistar esse objetivo?',
    inputProps: {
      type: 'number',
      placeholder: 'ex: 6',
      suffix: 'meses',
      min: 1,
      max: 120,
    },
    submitButtonProps: {
      label: 'Gerar simulação',
      emojiIcon: '✨',
    },
  },
] satisfies FormStepProps[]

export interface SimulationFormData {
  age: string
  income: string
  expenses: string
  debts: string
  spendingLeak: string
  goalName: string
  goalAmount: string
  goalDeadline: string
}

export type ChatMessage = {
  author: 'user' | 'assistant'
  content: string
  createdAt: string
}

// Registro persistido: une os dados coletados aos resultados gerados posteriormente.
export type SimulationRecord = SimulationFormData & {
  id: string
  createdAt: string
  insight?: InsightData
  messages?: ChatMessage[]
}

export function validateSimulationStep(
  stepId: keyof SimulationFormData,
  rawValue: string,
): string | null {
  const value = rawValue.trim()

  if (!value) {
    return 'Preencha este campo para continuar.'
  }

  switch (stepId) {
    case 'age': {
      const age = Number(value)
      if (!Number.isInteger(age) || age < 16 || age > 100) {
        return 'Informe uma idade inteira entre 16 e 100 anos.'
      }
      return null
    }
    case 'income': {
      if (parseCurrency(value) <= 0) {
        return 'Informe uma renda mensal maior que R$ 0,00.'
      }
      return null
    }
    case 'goalAmount': {
      if (parseCurrency(value) <= 0) {
        return 'Informe um valor de objetivo maior que R$ 0,00.'
      }
      return null
    }
    case 'expenses':
    case 'debts': {
      if (parseCurrency(value) < 0) {
        return 'Informe um valor válido.'
      }
      return null
    }
    case 'spendingLeak':
    case 'goalName': {
      if (value.length < 2) {
        return 'Escreva pelo menos 2 caracteres.'
      }
      return null
    }
    case 'goalDeadline': {
      const months = Number(value)
      if (!Number.isInteger(months) || months < 1 || months > 120) {
        return 'Informe um prazo inteiro entre 1 e 120 meses.'
      }
      return null
    }
  }
}
