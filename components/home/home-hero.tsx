import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  ScallopedStamp,
  ThemeIllustration,
  WavyPostmark,
} from '@/components/ui/postal-art'
import { THEME_OPTIONS } from '@/lib/letter-schema'

const PRIVACY_NOTICE =
  'Sua carta fica somente neste navegador. Nada é enviado para nenhum servidor.'

export function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12"
    >
      <div className="flex flex-col items-start gap-6 lg:col-span-6">
        <div className="space-y-4">
          <h1
            id="home-hero-title"
            className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl"
          >
            Escreva sua carta para o{' '}
            <span className="inline-block -rotate-1 border-2 border-foreground bg-[#FFD23F] px-2.5 py-0.5 shadow-brutal-sm">
              Papai Noel
            </span>
          </h1>

          <p className="max-w-md text-base leading-relaxed text-foreground/85 sm:text-lg">
            Escolha um papel ilustrado, anote até 3 presentes e receba na hora
            uma resposta carimbada pronta para copiar ou baixar como imagem.
          </p>
        </div>

        <div className="pt-1">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/carta">
              <span>Escrever carta</span>
              <ArrowRight className="h-4 w-4 stroke-[2.75]" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div
          role="note"
          aria-label="Aviso de privacidade"
          className="w-full max-w-md rounded-sm border-2 border-foreground bg-[#FFF3C4] p-4 shadow-brutal-sm"
        >
          <p className="text-sm font-semibold leading-relaxed text-foreground">
            {PRIVACY_NOTICE}
          </p>
        </div>
      </div>

      <div className="lg:col-span-6">
        <div
          aria-hidden="true"
          className="relative mx-auto w-full max-w-md overflow-hidden rounded-sm border-[3px] border-foreground bg-[#FFFCF5] shadow-brutal-lg"
        >
          <div className="festive-stripe h-3 w-full border-b-2 border-foreground" />

          <div className="p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#C62219]">
                  Oficina de Natal
                </p>
                <p className="font-serif text-2xl font-bold leading-tight text-foreground">
                  Cartão Postal do Polo Norte
                </p>
              </div>

              <div className="flex items-center gap-1">
                <WavyPostmark className="hidden text-[#C62219]/75 sm:block" />
                <ScallopedStamp className="rotate-2" />
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t-2 border-dashed border-foreground/30 pt-5 font-serif">
              <div className="flex items-baseline gap-2 border-b border-foreground/25 pb-1.5">
                <span className="font-sans text-xs font-bold text-muted-foreground">
                  Para:
                </span>
                <span className="text-lg font-bold text-foreground">
                  Papai Noel
                </span>
              </div>
              <div className="flex items-baseline gap-2 border-b border-foreground/25 pb-1.5">
                <span className="font-sans text-xs font-bold text-muted-foreground">
                  Destino:
                </span>
                <span className="text-base text-foreground/90">
                  Polo Norte · Entrega imediata
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <p className="text-xs font-bold text-muted-foreground">
                4 papéis ilustrados para escolher:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {THEME_OPTIONS.map((theme) => (
                  <div
                    key={theme.id}
                    className={`flex items-center gap-2 rounded-sm border-2 border-foreground px-2.5 py-1.5 ${theme.styles.cardBg}`}
                  >
                    <ThemeIllustration themeId={theme.id} className="h-6 w-6 shrink-0" />
                    <span className="text-xs font-extrabold text-foreground">
                      {theme.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
