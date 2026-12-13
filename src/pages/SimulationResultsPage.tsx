import {
  ArrowLeft,
  BanknoteArrowDown,
  CalendarClock,
  CreditCard,
  DollarSign,
  PiggyBank as PiggyBankIcon,
  TrendingUp,
  WalletCards,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import { AIInsightsCard } from '@/components/features/SimulationResults/AIInsightsCard'
import { Card } from '@/components/features/SimulationResults/Card'
import { PageHero } from '@/components/shared/PageHero'
import { useSimulationStorage } from '@/hooks/useSimulationStorage'
import { formatBRL, parseCurrency } from '@/utils/currency'
import {
  calcMonthlyRequired,
  calcMonthlySaving,
  formatDeadline,
  getBudgetDiagnosis,
  getDeadlineMessage,
} from '@/utils/simulation'

export function SimulationResultsPage() {
  const { id } = useParams<{ id: string }>()
  const { getFormData } = useSimulationStorage()

  // O id vem da URL; sem registro, exibimos uma tela amigável de fallback.
  const data = id ? getFormData(id) : null

  if (!data) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
        <PageHero
          title="Simulação não encontrada"
          subtitle="Essa simulação pode ter sido excluída ou o endereço está incorreto."
        />
        <div className="flex flex-wrap gap-3">
          <Link
            to="/"
            className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-85"
          >
            <TrendingUp className="size-4" />
            Nova simulação
          </Link>
          <Link
            to="/historico"
            className="border-border bg-secondary-button inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-opacity hover:opacity-85"
          >
            <ArrowLeft className="size-4" />
            Ver histórico
          </Link>
        </div>
      </main>
    )
  }

  const { goalAmount, goalDeadline, goalName, income, expenses, debts } = data

  const deadlineInMonths = Number(goalDeadline)
  const goalAmountNumber = parseCurrency(goalAmount)
  const monthlySaving = calcMonthlySaving(data)
  const monthlyRequired = calcMonthlyRequired(goalAmount, goalDeadline)
  const diagnosis = getBudgetDiagnosis(
    monthlySaving,
    parseCurrency(debts),
    monthlyRequired,
    goalAmountNumber,
  )

  const formattedDeadline = formatDeadline(goalDeadline)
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
          value={formatBRL(goalAmountNumber)}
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
          label="Economia mensal disponível"
          value={formatBRL(monthlySaving)}
          subtitleOverride={`Para atingir a meta, guarde ${formatBRL(monthlyRequired)} por mês.`}
          subtitle="Valor necessário para conquistar seu objetivo no prazo escolhido."
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="order-2 flex flex-col gap-4 lg:order-1 lg:col-span-2">
          <AIInsightsCard key={data.id} simulationId={data.id} />

          <section className="bg-card rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)]">
            <h2 className="text-primary text-xs font-semibold tracking-widest uppercase">
              Resumo rápido do orçamento
            </h2>
            <p className="text-foreground mt-2 text-base leading-relaxed font-medium">
              {diagnosis.message}
            </p>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              {diagnosis.tip}
            </p>
          </section>
        </div>

        <aside className="order-1 flex flex-col gap-4 lg:order-2">
          <Card
            icon={DollarSign}
            label="Renda Mensal"
            value={formatBRL(parseCurrency(income))}
            subtitle="Renda total mensal informada."
          />
          <Card
            icon={CreditCard}
            label="Custos Fixos de Vida"
            value={formatBRL(parseCurrency(expenses))}
            subtitle="Gastos essenciais por mês."
          />
          <Card
            icon={BanknoteArrowDown}
            label="Lazer e Extras"
            value={formatBRL(parseCurrency(debts))}
            subtitle="Gastos com diversão, iFood e saídas por mês."
          />
        </aside>
      </div>
    </main>
  )
}
