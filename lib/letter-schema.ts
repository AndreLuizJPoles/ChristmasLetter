import { z } from 'zod'
import type { GiftOption, LetterThemeId, ThemeOption } from '@/types/letter'

export const MAX_NAME_LENGTH = 30
export const MAX_GIFTS = 3
export const MAX_CUSTOM_GIFT_LENGTH = 40
export const MAX_MESSAGE_LENGTH = 500

export const LETTER_THEME_IDS = ['neve', 'polo-norte', 'ceia', 'estrela'] as const

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'neve',
    label: 'Neve',
    description: 'Azul gelo alegre, flocos desenhados e clima de inverno.',
    styles: {
      cardBg: 'bg-[#DDF2FD]',
      cardBorder: 'border-foreground',
      headerBg: 'bg-[#66C7F4]',
      accentText: 'text-[#0B4F7A]',
      badge: 'bg-[#FFFCF5] text-foreground border-foreground',
      stampBorder: 'border-[#0B4F7A]',
      stampText: 'text-[#0B4F7A]',
      ring: 'focus-visible:ring-foreground',
      selectedCard: 'bg-[#66C7F4] border-foreground shadow-brutal -translate-x-0.5 -translate-y-0.5',
    },
    palette: {
      background: '#66C7F4',
      backgroundEnd: '#66C7F4',
      surface: '#FFFCF5',
      border: '#141210',
      accent: '#0B4F7A',
      text: '#141210',
      mutedText: '#1E3A52',
      stamp: '#0B4F7A',
      badgeBg: '#DDF2FD',
      badgeText: '#141210',
    },
  },
  {
    id: 'polo-norte',
    label: 'Polo Norte',
    description: 'Vermelho festivo, selo amarelo e oficina dos duendes.',
    styles: {
      cardBg: 'bg-[#FFE5E1]',
      cardBorder: 'border-foreground',
      headerBg: 'bg-[#E02E24]',
      accentText: 'text-[#B51F17]',
      badge: 'bg-[#FFD23F] text-foreground border-foreground',
      stampBorder: 'border-[#B51F17]',
      stampText: 'text-[#B51F17]',
      ring: 'focus-visible:ring-foreground',
      selectedCard: 'bg-[#FFE5E1] border-foreground shadow-brutal -translate-x-0.5 -translate-y-0.5',
    },
    palette: {
      background: '#F49D96',
      backgroundEnd: '#F49D96',
      surface: '#FFFCF5',
      border: '#141210',
      accent: '#E02E24',
      text: '#141210',
      mutedText: '#4F2420',
      stamp: '#B51F17',
      badgeBg: '#FFD23F',
      badgeText: '#141210',
    },
  },
  {
    id: 'ceia',
    label: 'Ceia',
    description: 'Verde pinheiro vibrante, mesa pronta e noite feliz.',
    styles: {
      cardBg: 'bg-[#D8F7E4]',
      cardBorder: 'border-foreground',
      headerBg: 'bg-[#2EC46B]',
      accentText: 'text-[#126235]',
      badge: 'bg-[#FFFCF5] text-foreground border-foreground',
      stampBorder: 'border-[#126235]',
      stampText: 'text-[#126235]',
      ring: 'focus-visible:ring-foreground',
      selectedCard: 'bg-[#2EC46B] border-foreground shadow-brutal -translate-x-0.5 -translate-y-0.5',
    },
    palette: {
      background: '#2EC46B',
      backgroundEnd: '#2EC46B',
      surface: '#FFFCF5',
      border: '#141210',
      accent: '#126235',
      text: '#141210',
      mutedText: '#164A2C',
      stamp: '#126235',
      badgeBg: '#D8F7E4',
      badgeText: '#141210',
    },
  },
  {
    id: 'estrela',
    label: 'Estrela',
    description: 'Amarelo brilhante, céu de dezembro e bons desejos.',
    styles: {
      cardBg: 'bg-[#FFF3C4]',
      cardBorder: 'border-foreground',
      headerBg: 'bg-[#FFD23F]',
      accentText: 'text-[#7A5100]',
      badge: 'bg-[#141210] text-[#FFD23F] border-foreground',
      stampBorder: 'border-[#7A5100]',
      stampText: 'text-[#7A5100]',
      ring: 'focus-visible:ring-foreground',
      selectedCard: 'bg-[#FFD23F] border-foreground shadow-brutal -translate-x-0.5 -translate-y-0.5',
    },
    palette: {
      background: '#FFD23F',
      backgroundEnd: '#FFD23F',
      surface: '#FFFCF5',
      border: '#141210',
      accent: '#8A5B00',
      text: '#141210',
      mutedText: '#574115',
      stamp: '#7A5100',
      badgeBg: '#FFF3C4',
      badgeText: '#141210',
    },
  },
]

export const GIFT_OPTIONS: GiftOption[] = [
  { id: 'livro-historias', label: 'Livro de histórias' },
  { id: 'jogo-tabuleiro', label: 'Jogo de tabuleiro' },
  { id: 'kit-desenho', label: 'Kit de desenho' },
  { id: 'quebra-cabeca', label: 'Quebra-cabeça' },
  { id: 'pelucia', label: 'Pelúcia' },
  { id: 'bicicleta', label: 'Bicicleta' },
  { id: 'patins', label: 'Patins' },
  { id: 'instrumento-musical', label: 'Instrumento musical' },
  { id: 'fone-ouvido', label: 'Fone de ouvido' },
  { id: 'bloco-montar', label: 'Bloco de montar' },
]

export const letterSchema = z.object({
  name: z
    .string()
    .trim()
    .max(MAX_NAME_LENGTH, `O nome pode ter no máximo ${MAX_NAME_LENGTH} caracteres.`)
    .optional(),
  theme: z.enum(LETTER_THEME_IDS, {
    errorMap: () => ({ message: 'Escolha um tema para a sua carta.' }),
  }),
  gifts: z
    .array(
      z
        .string()
        .trim()
        .min(1, 'O nome do presente não pode ficar vazio.')
        .max(
          MAX_CUSTOM_GIFT_LENGTH,
          `Cada presente pode ter no máximo ${MAX_CUSTOM_GIFT_LENGTH} caracteres.`
        )
    )
    .max(MAX_GIFTS, `Você pode escolher no máximo ${MAX_GIFTS} presentes.`),
  message: z
    .string()
    .trim()
    .min(1, 'Escreva sua carta antes de enviar.')
    .max(MAX_MESSAGE_LENGTH, `Sua carta pode ter no máximo ${MAX_MESSAGE_LENGTH} caracteres.`),
})

export function isValidThemeId(value: unknown): value is LetterThemeId {
  return typeof value === 'string' && LETTER_THEME_IDS.includes(value as LetterThemeId)
}

export function isPresetGiftId(giftId: string): boolean {
  return GIFT_OPTIONS.some((option) => option.id === giftId)
}

export function getThemeOption(themeId: LetterThemeId): ThemeOption {
  const matchedTheme = THEME_OPTIONS.find((option) => option.id === themeId)
  if (matchedTheme) return matchedTheme
  return THEME_OPTIONS[1]
}

export function getGiftLabels(giftIds: string[]): string[] {
  const giftMap = new Map(GIFT_OPTIONS.map((option) => [option.id, option.label]))
  return giftIds
    .map((id) => giftMap.get(id) ?? id.trim())
    .filter((label) => label.length > 0)
}
