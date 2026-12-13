import { useInsight } from '@/hooks/useInsight'
import type { InsightData } from '@/services/InsightData'

import { InsightChat } from '../Insight/Chat'
import { Error } from '../Insight/Error'

interface AIInsightCardProps {
  simulationId: string
}

const STATUS_BADGE: Record<
  InsightData['status'],
  { label: string; className: string }
> = {
  verde: {
    label: 'No verde',
    className: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  },
  amarelo: {
    label: 'Atenção aos gastos',
    className: 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
  },
  vermelho: {
    label: 'Meta apertada',
    className: 'bg-red-500/15 text-red-600 dark:text-red-400',
  },
}

export function AIInsightsCard({ simulationId }: AIInsightCardProps) {
  // O hook decide se deve carregar da persistência ou consultar a IA.
  const { insight, isLoading, error, fetchInsight } = useInsight(simulationId)
  const badge = insight ? STATUS_BADGE[insight.status] : null

  return (
    <div className="bg-card order-2 flex h-[min(78vh,760px)] min-h-125 flex-col overflow-hidden rounded-2xl shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] lg:order-1 lg:col-span-2">
      <header className="border-border flex flex-wrap items-center justify-between gap-2 border-b px-6 pt-5 pb-4">
        <div className="flex items-center gap-3">
          <span aria-hidden="true">✨</span>
          <span className="text-primary text-xs font-semibold tracking-widest uppercase">
            Insight financeiro personalizado
          </span>
        </div>
        {badge && (
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${badge.className}`}
          >
            {badge.label}
          </span>
        )}
      </header>

      {isLoading && (
        <div
          className="space-y-3 p-6"
          aria-label="Gerando diagnóstico"
          role="status"
        >
          <div className="bg-muted h-4 w-3/4 animate-pulse rounded" />
          <div className="bg-muted h-4 animate-pulse rounded" />
          <div className="bg-muted h-4 w-5/6 animate-pulse rounded" />
        </div>
      )}
      {!isLoading && error && (
        <div className="p-6">
          <Error
            simulationId={simulationId}
            message={error}
            onRetry={() => fetchInsight(simulationId)}
          />
        </div>
      )}
      {!isLoading && insight && !error && (
        <InsightChat simulationId={simulationId} insight={insight} />
      )}
    </div>
  )
}
