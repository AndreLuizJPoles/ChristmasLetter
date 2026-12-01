'use client'

export default function GlobalErrorPage({ reset }: GlobalErrorPageProps) {
  const handleReset = () => {
    reset()
  }

  return (
    <html lang="pt-BR">
      <body className="flex min-h-screen items-center justify-center bg-[#FDF6E7] p-6 font-sans text-[#141210]">
        <div className="w-full max-w-md rounded-sm border-[3px] border-[#141210] bg-[#FFFCF5] p-8 text-center shadow-[8px_8px_0px_#141210]">
          <h1 className="font-serif text-2xl font-bold tracking-tight">
            Ocorreu um erro inesperado
          </h1>
          <p className="mt-3 text-sm font-medium leading-relaxed text-[#141210]/75">
            Recarregue a página para continuar escrevendo sua carta de Natal.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-6 inline-flex h-11 items-center justify-center rounded-sm border-2 border-[#141210] bg-[#E02E24] px-6 text-sm font-extrabold text-[#FFFCF5] shadow-[5px_5px_0px_#141210] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141210] focus-visible:ring-offset-2"
          >
            Tentar novamente
          </button>
        </div>
      </body>
    </html>
  )
}

export interface GlobalErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}
