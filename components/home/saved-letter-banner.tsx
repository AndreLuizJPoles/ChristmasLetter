'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { hasSavedLetter } from '@/lib/letter-storage'

export function SavedLetterBanner() {
  const [hasLetter, setHasLetter] = useState(false)

  useEffect(() => {
    setHasLetter(hasSavedLetter())
  }, [])

  if (!hasLetter) return null

  return (
    <aside
      aria-label="Resposta salva no navegador"
      className="mx-auto w-full max-w-6xl border-t border-black/15 pt-8"
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="text-base font-bold tracking-tight text-black">
            Você já tem uma resposta salva neste navegador.
          </p>
          <p className="text-sm text-black/65">
            Abra novamente a carta do Papai Noel ou escreva uma nova quando quiser.
          </p>
        </div>

        <Button asChild variant="outline" size="sm" className="shrink-0">
          <Link href="/resposta">Ver resposta salva</Link>
        </Button>
      </div>
    </aside>
  )
}
