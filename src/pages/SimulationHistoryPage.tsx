import {
  ExternalLink,
  PiggyBank,
  Target,
  Trash2,
  TrendingUp,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

import type { SimulationRecord } from '@/components/data/simulation'
import { PageHero } from '@/components/shared/PageHero'
import { useSimulationStorage } from '@/hooks/useSimulationStorage'
import { parseCurrency } from '@/utils/currency'
import { calcMonthlySaving } from '@/utils/simulation'

function formatDate(value: string) {
  return new Intl.DateTimeFormat('pt-BR').format(new Date(value))
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export function SimulationHistoryPage() {
  const { deleteSimulation, getSimulations } = useSimulationStorage()
  const [simulations, setSimulations] = useState<SimulationRecord[]>(() =>
    getSimulations().toReversed(),
  )

  const handleDelete = (simulation: SimulationRecord) => {
    const confirmed = window.confirm(
      `Excluir a simulação "${simulation.goalName || 'Objetivo financeiro'}"?`,
    )

    if (!confirmed) return

    deleteSimulation(simulation.id)
    setSimulations((current) =>
      current.filter(({ id }) => id !== simulation.id),
    )
  }

  return (
    <main className="mx-auto max-w-[996px] px-4 py-8 sm:py-9">
      <PageHero
        title="Histórico de simulações"
        subtitle="Acompanhe o histórico dos seus planos financeiros."
      />

      {simulations.length === 0 ? (
        <div className="border-border bg-card rounded-2xl border p-8 text-center shadow-[4px_4px_18px_0px_rgba(0,0,0,0.12)]">
          <PiggyBank className="text-primary mx-auto size-10" />
          <h2 className="mt-4 text-lg font-semibold">
            Nenhuma simulação ainda
          </h2>
          <p className="text-muted-foreground mt-2 text-sm">
            Crie sua primeira simulação para ver seus planos por aqui.
          </p>
          <Link
            to="/"
            className="bg-primary text-primary-foreground mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold"
          >
            <TrendingUp className="size-4" />
            Nova simulação
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {simulations.map((simulation) => (
            <article
              key={simulation.id}
              className="bg-card rounded-2xl px-6 py-5 shadow-[0_6px_16px_rgba(15,23,41,0.14)]"
            >
              <div className="grid gap-5 lg:grid-cols-[1.3fr_0.9fr_0.85fr_1.1fr_auto] lg:items-center lg:gap-6">
                <div className="flex items-center gap-3">
                  <div className="bg-muted-primary text-primary flex size-8 shrink-0 items-center justify-center rounded-lg">
                    <Target className="size-[18px]" />
                  </div>
                  <div>
                    <h2 className="text-[13px] font-bold">
                      {simulation.goalName || 'Objetivo financeiro'}
                    </h2>
                    <p className="text-muted-foreground mt-0.5 text-[11px]">
                      {formatDate(simulation.createdAt)}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-muted-foreground text-[10px] font-semibold tracking-wide uppercase">
                    Custo da meta
                  </p>
                  <p className="mt-1 text-[13px] font-bold">
                    {formatCurrency(parseCurrency(simulation.goalAmount))}
                  </p>
                </div>

                <div>
                  <p className="text-muted-foreground text-[10px] font-semibold tracking-wide uppercase">
                    Prazo
                  </p>
                  <p className="mt-1 text-[13px] font-bold">
                    {simulation.goalDeadline} meses
                  </p>
                </div>

                <div>
                  <p className="text-muted-foreground text-[10px] font-semibold tracking-wide uppercase">
                    Economia mensal
                  </p>
                  <p className="mt-1 text-[13px] font-bold">
                    {formatCurrency(calcMonthlySaving(simulation))}
                  </p>
                </div>

                <div className="border-border flex items-center gap-4 border-t pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                  <button
                    type="button"
                    onClick={() => handleDelete(simulation)}
                    aria-label={`Excluir simulação ${simulation.goalName || 'financeira'}`}
                    className="rounded-lg p-1.5 text-red-500 transition-colors hover:bg-red-500/10"
                  >
                    <Trash2 className="size-[18px]" />
                  </button>
                  <Link
                    to={`/resultado/${simulation.id}`}
                    className="border-border bg-secondary-button inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium whitespace-nowrap"
                  >
                    <ExternalLink className="size-3.5" />
                    Ver detalhes
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}
