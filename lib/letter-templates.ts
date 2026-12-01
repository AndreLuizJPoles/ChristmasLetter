import { getGiftLabels } from '@/lib/letter-schema'
import type { GeneratedReply, LetterThemeId, SavedLetter } from '@/types/letter'

interface ThemeCopySet {
  stampSubtitle: string
  openings: string[]
  closings: string[]
}

const THEME_COPY: Record<LetterThemeId, ThemeCopySet> = {
  neve: {
    stampSubtitle: 'Correio de Inverno',
    openings: [
      'A neve começou a cair bem devagar aqui fora quando a sua carta chegou à minha mesa. Parei tudo por alguns minutos para ler cada palavra com calma.',
      'Hoje o vento trouxe flocos leves até a janela da oficina, e a sua carta foi a melhor companhia desta noite fria. Que bom receber notícias suas.',
    ],
    closings: [
      'Que o seu dezembro tenha dias tranquilos, boas risadas e um clima leve perto de quem você gosta.',
      'Desejo a você um fim de ano sereno, cheio de paz e momentos simples que ficam na memória.',
    ],
  },
  'polo-norte': {
    stampSubtitle: 'Oficina Oficial do Natal',
    openings: [
      'A sua carta acabou de passar pelo correio principal do Polo Norte e já ganhou o carimbo oficial da oficina. Fiquei muito feliz ao abrir o envelope.',
      'Entre o barulho das ferramentas e o preparo do trenó, reservei um tempo especial para ler a sua carta aqui no Polo Norte. Obrigado por escrever.',
    ],
    closings: [
      'As renas já estão se preparando para a viagem, e levo os seus bons desejos comigo no trenó.',
      'Continue guardando esse carinho pelo Natal. Em breve o trenó cruza o céu levando boas lembranças.',
    ],
  },
  ceia: {
    stampSubtitle: 'Mesa de Natal do Polo Norte',
    openings: [
      'Recebi a sua carta logo depois de preparar um chocolate quente aqui na cozinha da oficina. Ler o que você escreveu deixou a noite ainda mais acolhedora.',
      'O cheiro de biscoito assando tomou conta da casa enquanto eu lia a sua carta. É sempre muito bom sentir esse espírito de casa cheia e mesa farta.',
    ],
    closings: [
      'Que a sua ceia seja cercada de gente querida, boa conversa e aquela alegria gostosa de estar junto.',
      'Desejo uma noite de Natal bem acolhedora, com mesa animada e muitos abraços sinceros.',
    ],
  },
  estrela: {
    stampSubtitle: 'Estrela Guia do Polo Norte',
    openings: [
      'O céu de dezembro está limpo e cheio de estrelas por aqui, e a sua carta chegou trazendo um brilho especial para a nossa noite.',
      'Olhei para a estrela mais alta no céu antes de abrir a sua carta e sorri logo nas primeiras linhas. Obrigado por compartilhar seus desejos.',
    ],
    closings: [
      'Que o próximo ano venha iluminado, com descobertas boas e motivos de sobra para celebrar.',
      'Leve esse brilho bom para os próximos meses e nunca deixe de acreditar nos seus planos.',
    ],
  },
}

function getDeterministicIndex(seed: string, length: number): number {
  if (length <= 1) return 0

  let hash = 0
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) % 2147483647
  }

  return Math.abs(hash) % length
}

export function formatGiftList(gifts: string[]): string {
  const labels = getGiftLabels(gifts)
  if (labels.length === 0) return ''
  if (labels.length === 1) return labels[0]
  if (labels.length === 2) return `${labels[0]} e ${labels[1]}`

  const leading = labels.slice(0, -1).join(', ')
  const last = labels[labels.length - 1]
  return `${leading} e ${last}`
}

export function formatSentDate(isoDate: string): string {
  const parsedDate = new Date(isoDate)
  const validDate = Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate

  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(validDate)
}

function buildGiftParagraph(formattedGifts: string, variantIndex: number): string {
  if (!formattedGifts) {
    const noGiftParagraphs = [
      'Vi que você não marcou nenhum presente específico na lista. Tudo bem! Às vezes o que mais vale no Natal são os bons momentos, e mesmo assim deixei uma surpresa guardada com carinho para você.',
      'Percebi que você deixou a lista de presentes em aberto. Admiro quem valoriza o espírito do Natal acima de tudo, e já pedi aos duendes para separarem uma lembrança especial.',
    ]
    return noGiftParagraphs[variantIndex % noGiftParagraphs.length]
  }

  const withGiftParagraphs = [
    `Anotei com cuidado o seu pedido de ${formattedGifts} na lista da oficina. Os duendes já conferiram tudo por aqui para preparar cada detalhe com atenção.`,
    `Já coloquei ${formattedGifts} na minha caderneta oficial. A equipe da oficina adorou a sua escolha e está trabalhando com calma para deixar tudo caprichado.`,
  ]

  return withGiftParagraphs[variantIndex % withGiftParagraphs.length]
}

export function generateSantaReply(letter: SavedLetter): GeneratedReply {
  const cleanName = letter.name.trim()
  const themeCopy = THEME_COPY[letter.theme]
  const seed = `${letter.theme}:${cleanName}:${letter.gifts.join(',')}:${letter.message.length}`
  const variantIndex = getDeterministicIndex(seed, 2)

  const greeting = cleanName ? `Olá, ${cleanName}!` : 'Olá, amigo do Natal!'
  const formattedGifts = formatGiftList(letter.gifts)
  const openingParagraph = themeCopy.openings[variantIndex % themeCopy.openings.length]
  const giftParagraph = buildGiftParagraph(formattedGifts, variantIndex)
  const closingParagraph = themeCopy.closings[variantIndex % themeCopy.closings.length]

  return {
    theme: letter.theme,
    recipientName: cleanName,
    greeting,
    paragraphs: [openingParagraph, giftParagraph, closingParagraph],
    giftsSummary: formattedGifts,
    closing: 'Com carinho e votos de um ótimo Natal,',
    signature: 'Papai Noel',
    stampTitle: 'RECEBIDO NO POLO NORTE',
    stampSubtitle: themeCopy.stampSubtitle,
  }
}

export function formatReplyPlainText(reply: GeneratedReply, sentDateLabel: string): string {
  const lines: string[] = [
    `${reply.stampTitle} (${sentDateLabel})`,
    reply.stampSubtitle,
    '',
    reply.greeting,
    '',
    ...reply.paragraphs.flatMap((paragraph) => [paragraph, '']),
  ]

  if (reply.giftsSummary) {
    lines.push(`Pedidos anotados: ${reply.giftsSummary}`)
    lines.push('')
  }

  lines.push(reply.closing)
  lines.push(reply.signature)

  return lines.join('\n')
}
