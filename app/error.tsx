'use client'

import Link from 'next/link'

import { Button } from '@/components/ui/button'

export default function ErrorPage({ reset }: ErrorPageProps) {
  const handleReset = () => {
    reset()
  }

  return (
    <div className="mx-auto flex w-full max-w-lg flex-1 items-center justify-center py-12">
      <div className="w-full rounded-sm border-[3px] border-foreground bg-[#FFFCF5] p-8 text-center shadow-brutal-lg">
        <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground">
          Algo saiu do esperado
        </h1>
        <p className="mt-3 text-sm font-medium leading-relaxed text-muted-foreground">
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
