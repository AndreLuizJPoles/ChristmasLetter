'use client'

import Link from 'next/link'

import { Button } from '@/components/ui/button'

export default function ErrorPage({ reset }: ErrorPageProps) {
  const handleReset = () => {
    reset()
  }

  return (
    <div className="mx-auto flex w-full max-w-lg flex-1 items-center justify-center py-12">
      <div className="w-full border border-black bg-[#FEFCFB] p-8 text-center">
        <h1 className="text-2xl font-black tracking-tight text-black">
          Algo saiu do esperado.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-black/70">
          Não foi possível carregar esta página agora. Você pode tentar
          novamente ou voltar para o início.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button type="button" onClick={handleReset}>
            Tentar novamente
          </Button>

          <Button asChild variant="outline">
            <Link href="/">Voltar ao início</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

export interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}
