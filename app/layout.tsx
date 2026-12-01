import type { Metadata } from 'next'
import Link from 'next/link'

import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Carta de Natal para o Papai Noel',
    template: '%s | Carta de Natal',
  },
  description:
    'Escreva sua carta para o Papai Noel com privacidade total no navegador e receba uma resposta personalizada do Polo Norte.',
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <body className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border-2 focus:border-black focus:bg-[#FEFCFB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black focus:outline-none"
        >
          Pular para o conteúdo principal
        </a>

        <header className="bg-transparent">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-6 sm:px-10">
            <Link
              href="/"
              className="text-xl font-black tracking-tight text-black transition-colors hover:text-[#FE3F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 sm:text-2xl"
            >
              polo norte.
            </Link>

            <nav aria-label="Navegação principal" className="flex items-center">
              <Link
                href="/carta"
                className="inline-flex h-11 items-center border-2 border-[#FE3F00] bg-[#FE3F00] px-5 text-sm font-medium text-[#F8F2EA] transition-colors hover:border-black hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              >
                Escrever carta
              </Link>
            </nav>
          </div>
        </header>

        <main
          id="main-content"
          className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 py-10 sm:px-10 sm:py-16"
        >
          {children}
        </main>

        <footer className="mt-16 bg-black text-[#F8F2EA]">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-2 px-5 py-8 text-xs sm:flex-row sm:items-center sm:px-10">
            <p className="text-base font-black tracking-tight text-[#F8F2EA]">
              polo norte.
            </p>
            <p className="text-[#F8F2EA]/75">
              Funciona somente neste navegador. Nenhum dado sai do seu dispositivo.
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}

export interface RootLayoutProps {
  children: React.ReactNode
}
