import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import { PageHero } from '@/components/shared/PageHero'
import { useSimulationStorage } from '@/hooks/useSimulationStorage'

export function SimulationChatPage() {
  const { id } = useParams<{ id: string }>()
  const { getFormData } = useSimulationStorage()
  const simulation = id ? getFormData(id) : null

  if (!simulation || !id) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
        <PageHero
          title="Simulação não encontrada"
          subtitle="Volte ao histórico e escolha uma simulação para conversar."
        />
        <Link
          to="/historico"
          className="bg-primary text-primary-foreground mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold"
        >
          <ArrowLeft className="size-4" />
          Ver histórico
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <Link
        to={`/resultado/${id}`}
        className="text-primary mb-5 inline-flex items-center gap-2 text-sm font-semibold"
      >
        <ArrowLeft className="size-4" />
        Voltar ao resultado
      </Link>
      <PageHero
        title="Converse com o FinZ"
        subtitle={`Tire dúvidas sobre o seu plano para ${simulation.goalName || 'sua meta financeira'}.`}
      />
      <p className="text-muted-foreground text-sm">
        Use o card de insight no resultado da simulação para conversar com o
        FinZ.
      </p>
    </main>
  )
}
