import {
  BanknoteArrowDown,
  CalendarClock,
  CreditCard,
  DollarSign,
  PiggyBank as PiggyBankIcon,
  WalletCards,
} from 'lucide-react'
import { useParams } from 'react-router-dom'

import type { SimulationFormData } from '@/components/data/simulation'
import { AIInsightsCard } from '@/components/features/SimulationResults/AIInsightsCardProps'
import { Card } from '@/components/features/SimulationResults/Card'
import { PageHero } from '@/components/shared/PageHero'
import { useSimulationStorage } from '@/hooks/useSimulationStorage'
import { parseCurrency } from '@/utils/currency'
import { calcMonthlyRequired, calcMonthlySaving } from '@/utils/simulation'

type BudgetDiagnosis = {
  message: string
  tip: string
}

function getDeadlineMessage(months: number) {
  if (months < 6) {
    return `Piscou, chegou! Em ${months} ${months === 1 ? 'mês' : 'meses'} o objetivo já é seu de verdade.`
  }

  if (months > 6) {
    return `Devagar e sempre! Mantendo o plano, seu sonho tá garantido em ${months} meses.`
  }

  return `Foco no objetivo! O plano está traçado para durar ${months} meses.`
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

function getBudgetDiagnosis(
  monthlySaving: number,
  leisureBudget: number,
  monthlyRequired: number,
  goalAmount: number,
): BudgetDiagnosis {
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
      tip: `Economizar ${formatCurrency(difference)} nas saídas vai garantir que você viaje sem culpa.`,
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

export function SimulationResultsPage() {
  const { id } = useParams<{ id: string }>()
  const { getFormData } = useSimulationStorage()

  const data = id ? getFormData(id) : null
  const formData: SimulationFormData = data ?? ({} as SimulationFormData)
  const {
    goalAmount = '',
    goalDeadline = '',
    goalName = '',
    income = '',
    expenses = '',
    debts = '',
  } = formData

  const deadlineInMonths = Number(goalDeadline)
  const monthlySaving = data ? calcMonthlySaving(data) : 0
  const monthlyRequired = calcMonthlyRequired(goalAmount, goalDeadline)
  const diagnosis = getBudgetDiagnosis(
    monthlySaving,
    parseCurrency(debts),
    monthlyRequired,
    parseCurrency(goalAmount),
  )

  const formattedDeadline = `${goalDeadline} ${deadlineInMonths === 1 ? 'mês' : 'meses'}`
  const deadlineMessage = getDeadlineMessage(deadlineInMonths)

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <PageHero
        title="Resultado da sua simulação"
        subtitle="Os números não mentem! (Mas relaxa, a gente perdoa aquele iFood de madrugada). Veja como ficou seu saldo final:"
      />

      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card
          icon={WalletCards}
          label="💰 Custo do sonho"
          value={goalAmount}
          subtitle={goalName || 'Seu objetivo financeiro'}
        />

        <Card
          icon={CalendarClock}
          label="Prazo"
          value={formattedDeadline}
          subtitle={deadlineMessage}
        />

        <Card
          variant="primary"
          icon={PiggyBankIcon}
          label="Economia mensal disponivel"
          value={formatCurrency(monthlySaving)}
          subtitleOverride={`Para atingir a meta, guarde ${formatCurrency(monthlyRequired)} por mes.`}
          subtitle="Valor necessário para conquistar seu objetivo no prazo escolhido."
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <section className="bg-card order-2 min-h-52 rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] lg:order-1 lg:col-span-2 lg:min-h-80">
          {data && <AIInsightsCard simulationId={data.id} />}
          <div className="mt-2">Diagnóstico:</div>
          <p className="mt-2 text-base leading-relaxed text-fuchsia-400 sm:text-shadow-lg">
            {diagnosis.message}
          </p>
          <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
            {diagnosis.tip}
          </p>
        </section>
        <aside className="order-1 flex flex-col gap-4 lg:order-2">
          <Card
            icon={DollarSign}
            label="Renda Mensal"
            value={income}
            subtitle={'Renda total bruta por mês.'}
          />
          <Card
            icon={CreditCard}
            label="Custos Fixos de Vida"
            value={expenses}
            subtitle={'Gastos essenciais por mês.'}
          />
          <Card
            icon={BanknoteArrowDown}
            label="Dívidas / Parcelas"
            value={debts}
            subtitle={'Valor comprometido em parcelas/depósito.'}
          />
        </aside>
      </div>
    </main>
  )
}
