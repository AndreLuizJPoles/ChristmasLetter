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
      className="mx-auto w-full max-w-5xl"
    >
      <div className="flex flex-col items-start justify-between gap-4 rounded-sm border-2 border-foreground bg-[#D8F7E4] p-5 shadow-brutal sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="font-serif text-lg font-bold text-foreground">
            Você já tem uma resposta guardada aqui!
          </p>
          <p className="text-sm font-medium text-foreground/85">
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
