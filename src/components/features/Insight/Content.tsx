import type { InsightData } from '@/services/InsightData'

interface ContentProps {
  insight: InsightData
}

export function Content({ insight }: ContentProps) {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-foreground text-sm font-semibold">
          Diagnóstico financeiro:
        </h3>
        <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
          {insight.diagnostico}
        </p>
      </div>
      <div>
        <h3 className="text-foreground text-sm font-semibold">
          Estratégia de ação:
        </h3>
        <ul className="text-muted-foreground mt-2 list-disc space-y-1 pl-6 text-sm">
          {insight.planoAcao.map((action, index) => (
            <li key={`${action}-${index}`}>{action}</li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-foreground text-sm font-semibold">Papo reto:</h3>
        <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
          {insight.conselhoSincericidio}
        </p>
      </div>
    </div>
  )
}
