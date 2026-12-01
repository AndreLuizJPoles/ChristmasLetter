import { Suspense } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { LetterForm } from '@/components/carta/letter-form'

export const metadata: Metadata = {
  title: 'Escrever carta',
  description:
    'Escolha um tema, marque até 3 presentes e escreva sua mensagem para o Papai Noel diretamente no navegador.',
}

function LetterFormFallback() {
  return (
    <div className="border border-black bg-[#FEFCFB] px-6 py-12 text-center text-sm text-black/60">
      Preparando o formulário da carta...
    </div>
  )
}

export default function CartaPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-block text-sm font-medium text-black/65 underline decoration-1 underline-offset-4 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
        >
          Voltar ao início
        </Link>

        <div className="space-y-2">
          <h1 className="text-3xl font-black leading-[1.02] tracking-[-0.03em] text-black sm:text-5xl">
            Escreva sua carta.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-black/70">
            Tudo fica guardado só neste navegador. Não pedimos nome completo,
            cidade, escola, idade nem e-mail.
          </p>
        </div>
      </div>

      <Suspense fallback={<LetterFormFallback />}>
        <LetterForm />
      </Suspense>
    </div>
  )
}
