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
    <div className="mx-auto w-full max-w-3xl border border-black bg-[#FEFCFB] px-6 py-12 text-center text-sm text-black/60">
      Abrindo a resposta do Polo Norte...
    </div>
  )
}

export default function RespostaPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="mx-auto w-full max-w-3xl space-y-2">
        <h1 className="text-3xl font-black leading-[1.02] tracking-[-0.03em] text-black sm:text-5xl">
          Resposta do Papai Noel.
        </h1>
        <p className="text-base leading-relaxed text-black/70">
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
