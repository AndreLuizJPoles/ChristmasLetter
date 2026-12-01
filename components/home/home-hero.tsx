import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'

const PRIVACY_NOTICE =
  'Sua carta fica somente neste navegador. Nada é enviado para nenhum servidor.'

export function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16"
    >
      <div className="flex flex-col items-start gap-7 lg:col-span-7">
        <div className="space-y-5">
          <h1
            id="home-hero-title"
            className="text-4xl font-black leading-[0.98] tracking-[-0.03em] text-black sm:text-6xl lg:text-[4.25rem]"
          >
            Escreva sua carta para o Papai Noel.
          </h1>

          <p className="max-w-lg text-lg leading-relaxed text-black/75 sm:text-xl">
            Escolha um tema, anote até 3 presentes e receba na hora uma resposta
            carimbada do Polo Norte para copiar ou baixar como imagem.
          </p>
        </div>

        <div className="flex flex-col items-start gap-5 pt-1">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/carta">
              <span>Escrever carta</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>

          <p
            role="note"
            aria-label="Aviso de privacidade"
            className="max-w-md border-l-2 border-[#FE3F00] pl-4 text-sm leading-relaxed text-black/75"
          >
            {PRIVACY_NOTICE}
          </p>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div
          aria-hidden="true"
          className="border border-black bg-[#FEFCFB] p-7 sm:p-9"
        >
          <div className="flex items-start justify-between gap-4 border-b border-black/15 pb-6">
            <div className="space-y-1">
              <p className="text-xs font-medium text-black/55">
                Correspondência de dezembro
              </p>
              <p className="text-xl font-black tracking-tight text-black">
                Polo Norte
              </p>
            </div>

            <div className="border-2 border-[#FE3F00] px-3 py-1.5 text-right">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#FE3F00]">
                Recebido
              </p>
              <p className="text-xs font-semibold text-black">Dezembro</p>
            </div>
          </div>

          <div className="space-y-4 py-7">
            <p className="font-serif text-xl font-bold text-black">
              Olá, amigo do Natal!
            </p>
            <p className="font-serif text-base leading-relaxed text-black/75">
              A sua carta chegou aqui na oficina e já ganhou o carimbo oficial.
              Os pedidos foram anotados com calma na nossa lista.
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-black/15 pt-5 text-xs text-black/60">
            <span>Neve, Polo Norte, Ceia ou Estrela</span>
            <span className="font-semibold text-black">PNG ou texto</span>
          </div>
        </div>
      </div>
    </section>
  )
}
