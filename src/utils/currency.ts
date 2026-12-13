const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

/**
 * Formata um valor numérico como moeda brasileira (ex: "R$ 1.500,00").
 */
export function formatBRL(value: number): string {
  return brlFormatter.format(Number.isFinite(value) ? value : 0)
}

/**
 * Converte uma string em uma máscara monetária brasileira, sem o símbolo.
 * O valor é tratado em centavos para que, ao digitar "1234", o resultado seja
 * "12,34". Use junto de um prefixo visual "R$" no input.
 */
export function formatBRLInput(value: string): string {
  const digits = value.replace(/\D/g, '')

  if (!digits) {
    return ''
  }

  const amountInCents = Number(digits)

  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amountInCents / 100)
}

export function parseCurrency(value: string): number {
  // Aceita a máscara brasileira do input (ex.: "1.234,56") e valores vazios.
  if (!value) {
    return 0
  }

  const normalized = value.replace(/[R$\s.]/g, '').replace(',', '.')
  const parsed = Number.parseFloat(normalized)

  return Number.isFinite(parsed) ? parsed : 0
}
