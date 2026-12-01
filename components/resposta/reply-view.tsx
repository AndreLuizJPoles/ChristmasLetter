'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight } from 'lucide-react'

import { NorthPoleStamp } from '@/components/resposta/north-pole-stamp'
import { Button } from '@/components/ui/button'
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
      <div className="mx-auto w-full max-w-3xl border border-black bg-[#FEFCFB] px-6 py-12 text-center">
        <p className="text-base font-bold text-black">
          Abrindo o envelope do Polo Norte...
        </p>
        <p className="mt-1 text-sm text-black/60">
          Se nenhuma carta estiver salva, você será redirecionado para escrever a sua.
        </p>
      </div>
    )
  }

  const { reply, sentDateLabel, themeOption, plainText } = replyData

  const handleCopy = async () => {
    const hasCopied = await copyTextToClipboard(plainText)
    if (!hasCopied) {
      setStatusMessage('Não foi possível copiar automaticamente. Tente selecionar o texto.')
      return
    }

    setIsCopied(true)
    setStatusMessage('Texto copiado para a área de transferência.')
    window.setTimeout(() => {
      setIsCopied(false)
    }, 2500)
  }

  const handleDownloadImage = () => {
    downloadReplyAsImage({ reply, sentDateLabel })
    setStatusMessage('Imagem da carta gerada para download.')
  }

  const handleDelete = () => {
    clearSavedLetter()
    router.replace('/carta')
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <section
        aria-label="Carta de resposta do Papai Noel"
        className="border border-black bg-[#FEFCFB]"
      >
        <div
          aria-hidden="true"
          className={cn('h-2 w-full', themeOption.styles.headerBg)}
        />

        <div className="flex flex-col gap-5 border-b border-black/15 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div className="space-y-1">
            <p className={cn('text-xs font-bold uppercase tracking-wider', themeOption.styles.accentText)}>
              Tema {themeOption.label}
            </p>
            <p className="text-xl font-black tracking-tight text-black">
              {reply.stampSubtitle}
            </p>
          </div>

          <NorthPoleStamp
            themeOption={themeOption}
            sentDateLabel={sentDateLabel}
            stampTitle="Recebido no Polo Norte"
          />
        </div>

        <div className="px-6 py-8 sm:px-10 sm:py-10">
          <article className="max-w-[60ch] space-y-5 text-base leading-[1.75] text-black/90 sm:text-lg">
            <h2 className="text-2xl font-black tracking-tight text-black sm:text-3xl">
              {reply.greeting}
            </h2>

            <div className="space-y-5 font-serif">
              {reply.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>

            {reply.giftsSummary && (
              <div
                className={cn(
                  'border-l-4 px-5 py-4',
                  themeOption.styles.stampBorder,
                  themeOption.styles.cardBg
                )}
              >
                <p className="text-xs font-semibold text-black/60">
                  Pedidos anotados na oficina
                </p>
                <p className="mt-1 text-base font-bold text-black sm:text-lg">
                  {reply.giftsSummary}
                </p>
              </div>
            )}

            <div className="space-y-1 border-t border-black/15 pt-6">
              <p className="font-serif italic text-black/65">{reply.closing}</p>
              <p className="text-2xl font-black tracking-tight text-black sm:text-3xl">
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
            <span>Baixar como imagem</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>

          <Button
            type="button"
            variant="outline"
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
          className="min-h-[1.5rem] text-sm font-medium text-black/75"
        >
          {statusMessage}
        </div>
      </div>

      <div className="flex flex-col items-start justify-between gap-3 border-t border-black/15 pt-6 text-sm sm:flex-row sm:items-center">
        <p className="text-xs text-black/60">
          Esta resposta fica guardada somente no seu navegador.
        </p>

        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="font-medium text-black/65 underline decoration-1 underline-offset-4 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            Início
          </Link>

          <Link
            href="/carta"
            className="font-semibold text-black underline decoration-1 underline-offset-4 transition-colors hover:text-[#FE3F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            Escrever nova carta
          </Link>
        </div>
      </div>
    </div>
  )
}
