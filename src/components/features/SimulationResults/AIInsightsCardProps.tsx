import { useInsight } from '@/hooks/useInsight'

import { InsightChat } from '../Insight/Chat'
import { Error } from '../Insight/Error'

interface AIInsightCardProps {
  simulationId: string
}

export function AIInsightsCard({ simulationId }: AIInsightCardProps) {
  const { insight, isLoading, error, fetchInsight } = useInsight(simulationId)

  return (
    <div className="bg-card order-2 flex h-[min(78vh,760px)] min-h-125 flex-col overflow-hidden rounded-2xl shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] lg:order-1 lg:col-span-2">
      <header className="border-border border-b px-6 pt-5 pb-4">
        <div className="mb-2 flex items-center gap-3">
          <span>✨</span>
          <span className="text-primary text-xs font-semibold tracking-widest uppercase">
            Insight financeiro personalizado
          </span>
        </div>
      </header>

      {isLoading && (
        <div className="space-y-3 p-3" aria-label="Gerando diagnóstico">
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
