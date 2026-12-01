import { Suspense } from 'react'
import type { Metadata } from 'next'

import { ReplyView } from '@/components/resposta/reply-view'

export const metadata: Metadata = {
  title: 'Resposta do Polo Norte',
  description:
    'Leia a resposta personalizada do Papai Noel, copie o texto ou baixe a carta como imagem.',
}

function ReplyViewFallback() {
  return (
    <div className="mx-auto w-full max-w-3xl rounded-sm border-[3px] border-foreground bg-[#FFFCF5] px-6 py-12 text-center font-serif text-base text-muted-foreground shadow-brutal-lg">
      Abrindo o envelope do Polo Norte...
    </div>
  )
}

export default function RespostaPage() {
  return (
    <div className="flex flex-col gap-7">
      <div className="mx-auto w-full max-w-3xl space-y-1.5">
        <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
          Resposta do Papai Noel
        </h1>
        <p className="text-sm font-medium leading-relaxed text-muted-foreground sm:text-base">
          Sua carta recebeu o carimbo do Polo Norte. Você pode copiar o texto,
          baixar como imagem ou apagar quando quiser.
        </p>
      </div>

      <Suspense fallback={<ReplyViewFallback />}>
        <ReplyView />
      </Suspense>
    </div>
  )
}
