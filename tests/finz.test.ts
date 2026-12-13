import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { parseInsightResponse } from '../src/services/aiService.ts'
import {
  formatBRL,
  formatBRLInput,
  parseCurrency,
} from '../src/utils/currency.ts'
import {
  calcMonthlyRequired,
  calcMonthlySaving,
  formatDeadline,
  getBudgetDiagnosis,
} from '../src/utils/simulation.ts'

describe('currency utilities', () => {
  it('formats digits into BRL input mask', () => {
    assert.equal(formatBRLInput(''), '')
    assert.equal(formatBRLInput('abc'), '')
    assert.equal(formatBRLInput('1234'), '12,34')
    assert.equal(formatBRLInput('150000'), '1.500,00')
  })

  it('parses formatted BRL strings safely', () => {
    assert.equal(parseCurrency('1.500,00'), 1500)
    assert.equal(parseCurrency('R$ 2.345,67'), 2345.67)
    assert.equal(parseCurrency(''), 0)
    assert.equal(parseCurrency('invalido'), 0)
  })

  it('formats numbers as BRL currency', () => {
    const formatted = formatBRL(1500)
    assert.match(formatted, /R\$\s*1\.500,00/)
  })
})

describe('simulation calculations', () => {
  it('calculates monthly saving and required monthly contribution', () => {
    const saving = calcMonthlySaving({
      age: '22',
      income: '3.000,00',
      expenses: '1.500,00',
      debts: '500,00',
      spendingLeak: 'iFood',
      goalName: 'Viagem',
      goalAmount: '2.400,00',
      goalDeadline: '6',
    })

    assert.equal(saving, 1000)
    assert.equal(calcMonthlyRequired('2.400,00', '6'), 400)
    assert.equal(calcMonthlyRequired('2.400,00', '0'), 0)
    assert.equal(calcMonthlyRequired('2.400,00', '-2'), 0)
  })

  it('formats singular and plural deadlines', () => {
    assert.equal(formatDeadline(1), '1 mês')
    assert.equal(formatDeadline('6'), '6 meses')
    assert.equal(formatDeadline('0'), '0 meses')
  })

  it('returns appropriate budget diagnosis tiers', () => {
    const green = getBudgetDiagnosis(1000, 300, 400, 2400)
    assert.match(green.message, /Show de bola/i)

    const yellow = getBudgetDiagnosis(200, 300, 400, 2400)
    assert.match(yellow.message, /Quase lá/i)

    const red = getBudgetDiagnosis(100, 100, 400, 2400)
    assert.match(red.tip, /12 meses/)
  })
})

describe('AI insight response parsing', () => {
  it('parses clean JSON and markdown-fenced JSON responses', () => {
    const raw = `\`\`\`json
    {
      "status": "verde",
      "diagnostico": "Tudo em ordem!",
      "planoAcao": ["Guardar R$ 400 por mês", "Manter reserva"],
      "conselhoSincericidio": "Menos frete grátis por impulso."
    }
    \`\`\``

    const parsed = parseInsightResponse(raw)
    assert.equal(parsed.status, 'verde')
    assert.equal(parsed.planoAcao.length, 2)
  })

  it('rejects malformed or incomplete insight payloads', () => {
    assert.throws(() => parseInsightResponse('not json'))
    assert.throws(() =>
      parseInsightResponse(
        JSON.stringify({ status: 'azul', diagnostico: 'oi' }),
      ),
    )
  })
})
