'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { NorthPoleStamp } from '@/components/resposta/north-pole-stamp'
import { Button } from '@/components/ui/button'
import { ThemeIllustration } from '@/components/ui/postal-art'
import { downloadReplyAsImage } from '@/lib/letter-canvas'
import { getThemeOption } from '@/lib/letter-schema'
import { clearSavedLetter, getSavedLetter } from '@/lib/letter-storage'
import {
  formatReplyPlainText,
  formatSentDate,
  generateSantaReply,
} from '@/lib/letter-templates'
import { cn } from '@/lib/utils'
import type { SavedLetter } from '@/types/letter'

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      return false
    }
  }

  if (typeof document === 'undefined') return false

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()

  let hasCopied = false
  try {
    hasCopied = document.execCommand('copy')
  } catch {
    hasCopied = false
  }

  document.body.removeChild(textarea)
  return hasCopied
}

export function ReplyView() {
  const router = useRouter()
  const [savedLetter, setSavedLetter] = useState<SavedLetter | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isCopied, setIsCopied] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    const letter = getSavedLetter()
    if (!letter) {
      router.replace('/carta')
      return
    }

    setSavedLetter(letter)
    setIsLoading(false)
  }, [router])

  const replyData = useMemo(() => {
    if (!savedLetter) return null
    const reply = generateSantaReply(savedLetter)
    const sentDateLabel = formatSentDate(savedLetter.createdAt)
    const themeOption = getThemeOption(savedLetter.theme)
    const plainText = formatReplyPlainText(reply, sentDateLabel)

    return {
      reply,
      sentDateLabel,
      themeOption,
      plainText,
    }
  }, [savedLetter])

  if (isLoading || !replyData) {
    return (
      <div className="mx-auto w-full max-w-3xl rounded-sm border-[3px] border-foreground bg-[#FFFCF5] px-6 py-12 text-center shadow-brutal-lg">
        <p className="font-serif text-lg font-bold text-foreground">
          Abrindo o envelope do Polo Norte...
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Se nenhuma carta estiver salva, você será redirecionado para escrever a sua.
        </p>
      </div>
    )
  }

  const { reply, sentDateLabel, themeOption, plainText } = replyData
  const isDarkHeader = themeOption.id === 'polo-norte'

  const handleCopy = async () => {
    const hasCopied = await copyTextToClipboard(plainText)
    if (!hasCopied) {
      setStatusMessage('Não foi possível copiar automaticamente. Tente selecionar o texto.')
      return
    }

    setIsCopied(true)
    setStatusMessage('Texto copiado para a área de transferência!')
    window.setTimeout(() => {
      setIsCopied(false)
    }, 2500)
  }

  const handleDownloadImage = () => {
    downloadReplyAsImage({ reply, sentDateLabel })
    setStatusMessage('Imagem PNG da carta gerada para download!')
  }

  const handleDelete = () => {
    clearSavedLetter()
    router.replace('/carta')
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-7">
      <section
        aria-label="Carta de resposta do Papai Noel"
        className="overflow-hidden rounded-sm border-[3px] border-foreground bg-[#FFFCF5] shadow-brutal-lg"
      >
        <div
          aria-hidden="true"
          className="festive-stripe h-3 w-full border-b-2 border-foreground"
        />

        <div
          className={cn(
            'flex flex-col gap-5 border-b-[3px] border-foreground px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8',
            themeOption.styles.headerBg
          )}
        >
          <div className="flex items-center gap-3.5">
            <ThemeIllustration
              themeId={themeOption.id}
              className="h-11 w-11 shrink-0 shadow-brutal-sm"
            />
            <div className="space-y-0.5">
              <span
                className={cn(
                  'inline-block rounded-sm border-2 px-2 py-0.5 text-xs font-extrabold',
                  themeOption.styles.badge
                )}
              >
                Tema {themeOption.label}
              </span>
              <p
                className={cn(
                  'font-serif text-base font-bold',
                  isDarkHeader ? 'text-[#FFFCF5]' : 'text-foreground'
                )}
              >
                {reply.stampSubtitle}
              </p>
            </div>
          </div>

          <NorthPoleStamp
            themeOption={themeOption}
            sentDateLabel={sentDateLabel}
            stampTitle="Recebido no Polo Norte"
          />
        </div>

        <div className="px-6 py-8 sm:px-10 sm:py-10">
          <article className="max-w-[60ch] space-y-5 font-serif text-base leading-[1.75] text-foreground sm:text-lg">
            <h2
              className={cn(
                'text-3xl font-bold tracking-tight sm:text-4xl',
                themeOption.styles.accentText
              )}
            >
              {reply.greeting}
            </h2>

            {reply.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-pretty">
                {paragraph}
              </p>
            ))}

            {reply.giftsSummary && (
              <div
                className={cn(
                  'rounded-sm border-2 border-foreground px-5 py-4 font-sans shadow-brutal-sm',
                  themeOption.styles.cardBg
                )}
              >
                <p className="text-xs font-extrabold text-muted-foreground">
                  Pedidos anotados na oficina
                </p>
                <p className="mt-1 font-serif text-lg font-bold text-foreground">
                  {reply.giftsSummary}
                </p>
              </div>
            )}

            <div className="space-y-1 border-t-2 border-dashed border-foreground/25 pt-6">
              <p className="italic text-muted-foreground">{reply.closing}</p>
              <p
                className={cn(
                  'text-3xl font-bold sm:text-4xl',
                  themeOption.styles.accentText
                )}
              >
                {reply.signature}
              </p>
            </div>
          </article>
        </div>
      </section>

      <div className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button
            type="button"
            variant="default"
            onClick={handleDownloadImage}
            className="w-full sm:w-auto"
          >
            Baixar como imagem
          </Button>

          <Button
            type="button"
            variant="secondary"
            onClick={handleCopy}
            className="w-full sm:w-auto"
          >
            {isCopied ? 'Texto copiado!' : 'Copiar texto'}
          </Button>

          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            className="w-full sm:ml-auto sm:w-auto"
          >
            Apagar minha carta
          </Button>
        </div>

        <div
          role="status"
          aria-live="polite"
          className="flex min-h-[2rem] items-center"
        >
          {statusMessage && (
            <span className="rounded-sm border-2 border-foreground bg-[#D8F7E4] px-3 py-1 text-xs font-extrabold text-foreground shadow-brutal-sm">
              {statusMessage}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col items-start justify-between gap-3 border-t-2 border-foreground/20 pt-5 text-sm sm:flex-row sm:items-center">
        <p className="text-xs font-medium text-muted-foreground">
          Esta resposta fica guardada somente no seu navegador.
        </p>

        <div className="flex items-center gap-5">
          <Link
            href="/"
            className="font-bold text-foreground/75 underline decoration-2 underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
          >
            Início
          </Link>

          <Link
            href="/carta"
            className="font-extrabold text-foreground underline decoration-2 underline-offset-4 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
          >
            Escrever nova carta
          </Link>
        </div>
      </div>
    </div>
  )
}
