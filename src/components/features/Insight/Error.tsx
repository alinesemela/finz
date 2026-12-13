interface ErrorProps {
  simulationId: string
  message: string
  onRetry: () => void
}

export function Error({ simulationId, message, onRetry }: ErrorProps) {
  return (
    <div className="border-destructive/30 rounded-xl border p-4">
      <p className="text-destructive text-sm">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        data-simulation-id={simulationId}
        className="border-border hover:bg-secondary-button mt-3 cursor-pointer rounded-lg border px-3 py-2 text-sm font-medium transition-colors"
      >
        Tentar novamente
      </button>
    </div>
  )
}
