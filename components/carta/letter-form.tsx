'use client'

import { useState, type KeyboardEvent } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ThemeIllustration } from '@/components/ui/postal-art'
import { Textarea } from '@/components/ui/textarea'
import {
  getGiftLabels,
  GIFT_OPTIONS,
  isPresetGiftId,
  letterSchema,
  MAX_CUSTOM_GIFT_LENGTH,
  MAX_GIFTS,
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
  THEME_OPTIONS,
} from '@/lib/letter-schema'
import { saveLetter } from '@/lib/letter-storage'
import { cn } from '@/lib/utils'
import type { LetterFormValues, LetterThemeId } from '@/types/letter'

const DEFAULT_VALUES: LetterFormValues = {
  name: '',
  theme: 'polo-norte',
  gifts: [],
  message: '',
}

export function LetterForm() {
  const router = useRouter()
  const [customGiftInput, setCustomGiftInput] = useState('')
  const [customGiftFeedback, setCustomGiftFeedback] = useState('')

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LetterFormValues>({
    resolver: zodResolver(letterSchema),
    defaultValues: DEFAULT_VALUES,
    mode: 'onSubmit',
  })

  const selectedTheme = watch('theme')
  const selectedGifts = watch('gifts')
  const messageValue = watch('message')
  const nameValue = watch('name') ?? ''

  const hasReachedGiftLimit = selectedGifts.length >= MAX_GIFTS
  const customGifts = selectedGifts.filter((gift) => !isPresetGiftId(gift))
  const messageLength = messageValue.length
  const isNearMessageLimit = messageLength >= MAX_MESSAGE_LENGTH - 40

  const handleThemeSelect = (themeId: LetterThemeId) => {
    setValue('theme', themeId, { shouldValidate: true, shouldDirty: true })
  }

  const handleThemeKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const isNextKey = event.key === 'ArrowRight' || event.key === 'ArrowDown'
    const isPrevKey = event.key === 'ArrowLeft' || event.key === 'ArrowUp'

    if (!isNextKey && !isPrevKey) return

    event.preventDefault()
    const total = THEME_OPTIONS.length
    const nextIndex = isNextKey
      ? (currentIndex + 1) % total
      : (currentIndex - 1 + total) % total

    const nextTheme = THEME_OPTIONS[nextIndex]
    handleThemeSelect(nextTheme.id)

    const nextButton = document.getElementById(`theme-option-${nextTheme.id}`)
    nextButton?.focus()
  }

  const handleGiftToggle = (giftId: string, isChecked: boolean) => {
    setCustomGiftFeedback('')

    if (isChecked) {
      if (selectedGifts.includes(giftId)) return
      if (selectedGifts.length >= MAX_GIFTS) return
      setValue('gifts', [...selectedGifts, giftId], {
        shouldValidate: true,
        shouldDirty: true,
      })
      return
    }

    setValue(
      'gifts',
      selectedGifts.filter((id) => id !== giftId),
      { shouldValidate: true, shouldDirty: true }
    )
  }

  const handleAddCustomGift = () => {
    const trimmedGift = customGiftInput.trim()

    if (!trimmedGift) {
      setCustomGiftFeedback('Digite o nome do presente antes de adicionar.')
      return
    }

    if (selectedGifts.length >= MAX_GIFTS) {
      setCustomGiftFeedback(`Você já escolheu ${MAX_GIFTS} presentes. Remova um para adicionar outro.`)
      return
    }

    const normalizedGift = trimmedGift.toLowerCase()
    const existingLabels = getGiftLabels(selectedGifts).map((label) =>
      label.toLowerCase()
    )

    if (existingLabels.includes(normalizedGift)) {
      setCustomGiftFeedback('Esse presente já está na sua lista.')
      return
    }

    const matchingPreset = GIFT_OPTIONS.find(
      (option) => option.label.toLowerCase() === normalizedGift
    )

    const nextGiftValue = matchingPreset ? matchingPreset.id : trimmedGift
    setValue('gifts', [...selectedGifts, nextGiftValue], {
      shouldValidate: true,
      shouldDirty: true,
    })
    setCustomGiftInput('')
    setCustomGiftFeedback('')
  }

  const handleCustomGiftKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return
    event.preventDefault()
    handleAddCustomGift()
  }

  const handleRemoveCustomGift = (giftToRemove: string) => {
    setValue(
      'gifts',
      selectedGifts.filter((item) => item !== giftToRemove),
      { shouldValidate: true, shouldDirty: true }
    )
    setCustomGiftFeedback('')
  }

  const handleFormSubmit = (values: LetterFormValues) => {
    saveLetter(values)
    router.push('/resposta')
  }

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      noValidate
      className="overflow-hidden rounded-sm border-[3px] border-foreground bg-[#FFFCF5] shadow-brutal-lg"
    >
      <div
        aria-hidden="true"
        className="festive-stripe h-3 w-full border-b-2 border-foreground"
      />

      <div className="space-y-8 p-6 sm:p-8">
        <section className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="letter-name">
              Seu nome ou apelido (opcional)
            </Label>
            <span className="text-xs font-bold text-muted-foreground">
              {nameValue.length} / {MAX_NAME_LENGTH}
            </span>
          </div>

          <Input
            id="letter-name"
            type="text"
            autoComplete="off"
            maxLength={MAX_NAME_LENGTH}
            placeholder="Como o Papai Noel pode te chamar?"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={
              errors.name ? 'letter-name-error letter-name-hint' : 'letter-name-hint'
            }
            {...register('name')}
          />

          <p id="letter-name-hint" className="text-xs text-muted-foreground">
            Só o primeiro nome ou um apelido já basta.
          </p>

          <div aria-live="polite" className="min-h-[1.25rem]">
            {errors.name && (
              <p
                id="letter-name-error"
                className="inline-block rounded-sm border-2 border-foreground bg-[#FFE5E1] px-2.5 py-1 text-xs font-bold text-[#B51F17]"
              >
                {errors.name.message}
              </p>
            )}
          </div>
        </section>

        <fieldset className="space-y-3 border-t-2 border-dashed border-foreground/25 pt-7">
          <legend
            id="theme-selector-label"
            className="text-sm font-extrabold text-foreground"
          >
            Escolha o tema visual da carta
          </legend>

          <div
            role="radiogroup"
            aria-labelledby="theme-selector-label"
            aria-invalid={Boolean(errors.theme)}
            aria-describedby={errors.theme ? 'letter-theme-error' : undefined}
            className="grid grid-cols-1 gap-3.5 sm:grid-cols-2"
          >
            {THEME_OPTIONS.map((option, index) => {
              const isSelected = selectedTheme === option.id

              return (
                <button
                  key={option.id}
                  id={`theme-option-${option.id}`}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleThemeSelect(option.id)}
                  onKeyDown={(event) => handleThemeKeyDown(event, index)}
                  className={cn(
                    'flex flex-col items-start gap-2.5 rounded-sm border-2 border-foreground p-4 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2',
                    isSelected
                      ? option.styles.selectedCard
                      : 'bg-white text-foreground hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-sm'
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2.5">
                      <ThemeIllustration themeId={option.id} className="h-8 w-8 shrink-0" />
                      <span className="font-serif text-lg font-bold text-foreground">
                        {option.label}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={cn(
                        'flex h-5 w-5 items-center justify-center rounded-sm border-2 border-foreground text-xs font-black',
                        isSelected
                          ? 'bg-foreground text-[#FFD23F]'
                          : 'bg-[#FFFCF5] text-transparent'
                      )}
                    >
                      ✓
                    </span>
                  </div>

                  <p className="text-xs font-medium leading-relaxed text-foreground/85">
                    {option.description}
                  </p>
                </button>
              )
            })}
          </div>

          <div aria-live="polite" className="min-h-[1.25rem]">
            {errors.theme && (
              <p
                id="letter-theme-error"
                className="inline-block rounded-sm border-2 border-foreground bg-[#FFE5E1] px-2.5 py-1 text-xs font-bold text-[#B51F17]"
              >
                {errors.theme.message}
              </p>
            )}
          </div>
        </fieldset>

        <fieldset className="space-y-4 border-t-2 border-dashed border-foreground/25 pt-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <legend className="text-sm font-extrabold text-foreground">
              Lista de presentes (opcional, até {MAX_GIFTS})
            </legend>
            <span
              aria-live="polite"
              className={cn(
                'rounded-sm border-2 border-foreground px-2.5 py-0.5 text-xs font-extrabold shadow-brutal-sm',
                hasReachedGiftLimit
                  ? 'bg-[#E02E24] text-[#FFFCF5]'
                  : 'bg-[#FFD23F] text-foreground'
              )}
            >
              {selectedGifts.length} de {MAX_GIFTS} escolhidos
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {GIFT_OPTIONS.map((gift) => {
              const isChecked = selectedGifts.includes(gift.id)
              const isDisabled = !isChecked && hasReachedGiftLimit
              const checkboxId = `gift-${gift.id}`

              return (
                <label
                  key={gift.id}
                  htmlFor={checkboxId}
                  className={cn(
                    'flex items-center gap-3 rounded-sm border-2 border-foreground px-3.5 py-2.5 text-sm font-semibold transition-all',
                    isChecked
                      ? 'bg-[#D8F7E4] font-bold text-foreground shadow-brutal-sm -translate-x-0.5 -translate-y-0.5'
                      : 'bg-white text-foreground',
                    isDisabled
                      ? 'cursor-not-allowed bg-muted/60 opacity-50'
                      : 'cursor-pointer hover:bg-[#FFF3C4]'
                  )}
                >
                  <Checkbox
                    id={checkboxId}
                    checked={isChecked}
                    disabled={isDisabled}
                    onCheckedChange={(checked) =>
                      handleGiftToggle(gift.id, checked === true)
                    }
                  />
                  <span className="leading-snug">{gift.label}</span>
                </label>
              )
            })}
          </div>

          <div className="space-y-2.5 pt-2">
            <Label htmlFor="custom-gift-input">
              Quer pedir algo que não está na lista?
            </Label>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <Input
                id="custom-gift-input"
                type="text"
                autoComplete="off"
                maxLength={MAX_CUSTOM_GIFT_LENGTH}
                value={customGiftInput}
                disabled={hasReachedGiftLimit}
                placeholder={
                  hasReachedGiftLimit
                    ? 'Limite de 3 presentes atingido'
                    : 'Ex: Patinete, bola de futebol, livro favorito...'
                }
                onChange={(event) => {
                  setCustomGiftInput(event.target.value)
                  if (customGiftFeedback) setCustomGiftFeedback('')
                }}
                onKeyDown={handleCustomGiftKeyDown}
                aria-describedby={
                  customGiftFeedback ? 'custom-gift-feedback' : undefined
                }
              />

              <Button
                type="button"
                variant="secondary"
                disabled={hasReachedGiftLimit}
                onClick={handleAddCustomGift}
                className="shrink-0"
              >
                Adicionar
              </Button>
            </div>

            {customGifts.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {customGifts.map((customGift) => (
                  <span
                    key={customGift}
                    className="inline-flex items-center gap-2 rounded-sm border-2 border-foreground bg-[#D8F7E4] px-3 py-1 text-sm font-bold text-foreground shadow-brutal-sm"
                  >
                    <span>{customGift}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveCustomGift(customGift)}
                      aria-label={`Remover ${customGift} da lista de presentes`}
                      className="inline-flex h-5 w-5 items-center justify-center rounded-sm border border-foreground bg-[#FFFCF5] text-foreground transition-colors hover:bg-[#E02E24] hover:text-[#FFFCF5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                    >
                      <X className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div aria-live="polite" className="min-h-[1.25rem]">
              {customGiftFeedback && (
                <p
                  id="custom-gift-feedback"
                  className="text-xs font-bold text-[#B51F17]"
                >
                  {customGiftFeedback}
                </p>
              )}
            </div>
          </div>

          <div aria-live="polite" className="min-h-[1.25rem]">
            {errors.gifts && (
              <p
                id="letter-gifts-error"
                className="inline-block rounded-sm border-2 border-foreground bg-[#FFE5E1] px-2.5 py-1 text-xs font-bold text-[#B51F17]"
              >
                {errors.gifts.message}
              </p>
            )}
          </div>
        </fieldset>

        <section className="space-y-2 border-t-2 border-dashed border-foreground/25 pt-7">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="letter-message">
              Sua carta para o Papai Noel{' '}
              <span aria-hidden="true" className="text-primary">
                *
              </span>
            </Label>
            <span
              aria-live="polite"
              className={cn(
                'rounded-sm border-2 border-foreground px-2 py-0.5 text-xs font-extrabold',
                isNearMessageLimit
                  ? 'bg-[#E02E24] text-[#FFFCF5]'
                  : 'bg-white text-foreground'
              )}
            >
              {messageLength} / {MAX_MESSAGE_LENGTH}
            </span>
          </div>

          <Textarea
            id="letter-message"
            rows={6}
            maxLength={MAX_MESSAGE_LENGTH}
            placeholder="Conte como foi o seu ano e deixe um recado especial para o Polo Norte..."
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message
                ? 'letter-message-error letter-message-hint'
                : 'letter-message-hint'
            }
            className="font-serif text-base leading-relaxed"
            {...register('message')}
          />

          <p id="letter-message-hint" className="text-xs text-muted-foreground">
            Escreva livremente até {MAX_MESSAGE_LENGTH} caracteres.
          </p>

          <div aria-live="polite" className="min-h-[1.25rem]">
            {errors.message && (
              <p
                id="letter-message-error"
                className="inline-block rounded-sm border-2 border-foreground bg-[#FFE5E1] px-2.5 py-1 text-xs font-bold text-[#B51F17]"
              >
                {errors.message.message}
              </p>
            )}
          </div>
        </section>

        <div className="flex flex-col gap-4 border-t-2 border-foreground pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold text-muted-foreground">
            Salvo somente neste navegador, sem envio para servidores.
          </p>

          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="w-full sm:w-auto"
          >
            <span>Enviar para o Polo Norte</span>
            <ArrowRight className="h-4 w-4 stroke-[2.75]" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </form>
  )
}
