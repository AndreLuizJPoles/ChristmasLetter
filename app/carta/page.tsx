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
    <div className="rounded-sm border-[3px] border-foreground bg-[#FFFCF5] px-6 py-12 text-center font-serif text-base text-muted-foreground shadow-brutal-lg">
      Preparando o papel da sua carta...
    </div>
  )
}

export default function CartaPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <div className="space-y-3">
        <Link
          href="/"
          className="inline-block text-sm font-bold text-foreground/75 underline decoration-2 underline-offset-4 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
        >
          Voltar ao início
        </Link>

        <div className="space-y-1.5">
          <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
            Escreva sua carta para o Papai Noel
          </h1>
          <p className="max-w-xl text-sm font-medium leading-relaxed text-muted-foreground sm:text-base">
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
