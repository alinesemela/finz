import { ArrowLeft, ArrowRight, type LucideIcon } from 'lucide-react'
import { type SyntheticEvent, useState } from 'react'

import {
  type SimulationFormData,
  validateSimulationStep,
} from '@/components/data/simulation'
import { Button } from '@/components/shared/Button'
import { Input, type InputProps } from '@/components/shared/Input'
import { formatBRLInput } from '@/utils/currency'

export interface FormStepProps {
  id: keyof SimulationFormData
  icon: LucideIcon
  title: string
  question: string
  inputProps: InputProps
  submitButtonProps?: {
    label: string
    emojiIcon?: string
  }
}

interface ActionsButtonsProps {
  initialValue?: string
  onBack: () => void
  onNext: (value: string) => void
  hideBackButton?: boolean
}

export function FormStep({
  id,
  icon: Icon,
  title,
  question,
  inputProps,
  submitButtonProps,
  initialValue = '',
  onBack,
  onNext,
  hideBackButton,
}: FormStepProps & ActionsButtonsProps) {
  // A chave aplicada pelo pai recria este estado ao trocar de pergunta.
  const [inputValue, setInputValue] = useState(initialValue)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const isCurrencyInput = inputProps.prefix === 'R$'

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()

    const validationError = validateSimulationStep(id, inputValue)
    if (validationError) {
      setErrorMessage(validationError)
      return
    }

    onNext(isCurrencyInput ? inputValue : inputValue.trim())
  }

  return (
    <div className="bg-card rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] sm:p-8">
      <div className="bg-primary mb-4 flex size-15 items-center justify-center rounded-xl">
        <Icon size={32} className="text-primary-foreground" />
      </div>
      <h2 className="text-primary mb-1 text-xs font-semibold tracking-widest uppercase">
        {title}
      </h2>
      <h3 className="text-foreground mb-6 text-xl leading-snug font-semibold sm:text-2xl">
        {question}
      </h3>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div>
          <Input
            {...inputProps}
            aria-invalid={Boolean(errorMessage)}
            aria-describedby={errorMessage ? `${id}-error` : undefined}
            value={inputValue}
            onChange={(e) => {
              if (errorMessage) {
                setErrorMessage(null)
              }
              // A máscara só é aplicada em valores monetários; textos e números seguem puros.
              setInputValue(
                isCurrencyInput
                  ? formatBRLInput(e.target.value)
                  : e.target.value,
              )
            }}
          />
          {errorMessage && (
            <p
              id={`${id}-error`}
              role="alert"
              className="text-destructive mt-2 text-xs font-medium"
            >
              {errorMessage}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
          {!hideBackButton && (
            <Button
              type="button"
              onClick={onBack}
              variant="ghost"
              icon={ArrowLeft}
              className="order-2 flex-1 justify-center rounded-xl py-3 sm:order-1"
            >
              Voltar
            </Button>
          )}
          <Button
            type="submit"
            variant="primary"
            icon={!submitButtonProps ? ArrowRight : undefined}
            disabled={!inputValue.trim()}
            className="order-1 flex-1 sm:order-2"
          >
            {submitButtonProps?.label ?? 'Próximo'}
            {submitButtonProps?.emojiIcon}
          </Button>
        </div>
      </form>
    </div>
  )
}
