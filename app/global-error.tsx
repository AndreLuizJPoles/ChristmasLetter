'use client'

export default function GlobalErrorPage({ reset }: GlobalErrorPageProps) {
  const handleReset = () => {
    reset()
  }

  return (
    <html lang="pt-BR">
      <body className="flex min-h-screen items-center justify-center bg-[#F8F2EA] p-6 font-sans text-black">
        <div className="w-full max-w-md border border-black bg-[#FEFCFB] p-8 text-center">
          <h1 className="text-2xl font-black tracking-tight">
            Ocorreu um erro inesperado.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-black/70">
            Recarregue a página para continuar escrevendo sua carta de Natal.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-6 inline-flex h-12 items-center justify-center border-2 border-[#FE3F00] bg-[#FE3F00] px-6 text-sm font-medium text-[#F8F2EA] transition-colors hover:border-black hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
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
