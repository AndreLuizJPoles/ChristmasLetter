import type { Metadata } from 'next'
import Link from 'next/link'

import { SantaHatMark } from '@/components/ui/postal-art'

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
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border-2 focus:border-foreground focus:bg-[#FFD23F] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-foreground focus:shadow-brutal-sm focus:outline-none"
        >
          Pular para o conteúdo principal
        </a>

        <header className="border-b-[3px] border-foreground bg-[#FFFCF5]">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
            >
              <SantaHatMark className="transition-transform group-hover:-rotate-6" />
              <span className="font-serif text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                Correio do Polo Norte
              </span>
            </Link>

            <nav aria-label="Navegação principal" className="flex items-center">
              <Link
                href="/carta"
                className="inline-flex h-10 items-center rounded-sm border-2 border-foreground bg-[#FFD23F] px-4 text-sm font-extrabold text-foreground shadow-brutal-sm transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
              >
                Escrever carta
              </Link>
            </nav>
          </div>
        </header>

        <main
          id="main-content"
          className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-5 py-10 sm:px-8 sm:py-14"
        >
          {children}
        </main>

        <footer className="mt-12 border-t-[3px] border-foreground bg-[#141210] text-[#FFFCF5]">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-start justify-between gap-2 px-5 py-6 text-xs sm:flex-row sm:items-center sm:px-8">
            <p className="font-serif text-base font-bold text-[#FFD23F]">
              Correio do Polo Norte
            </p>
            <p className="text-[#FFFCF5]/80">
              Funciona somente neste navegador, sem guardar seus dados em servidores.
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
