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
    description: 'Fundo gelo suave, tipografia preta e acento azul.',
    styles: {
      cardBg: 'bg-[#EEF5FA]',
      cardBorder: 'border-black',
      headerBg: 'bg-[#1D5B8C]',
      accentText: 'text-[#1D5B8C]',
      badge: 'bg-[#FEFCFB] text-black border-black',
      stampBorder: 'border-[#1D5B8C]',
      stampText: 'text-[#1D5B8C]',
      ring: 'focus-visible:ring-black',
      selectedCard: 'bg-[#EEF5FA] border-black',
    },
    palette: {
      background: '#EEF5FA',
      backgroundEnd: '#EEF5FA',
      surface: '#FEFCFB',
      border: '#000000',
      accent: '#1D5B8C',
      text: '#000000',
      mutedText: '#475569',
      stamp: '#1D5B8C',
      badgeBg: '#EEF5FA',
      badgeText: '#000000',
    },
  },
  {
    id: 'polo-norte',
    label: 'Polo Norte',
    description: 'Laranja-vermelho editorial, papel creme e carimbo vivo.',
    styles: {
      cardBg: 'bg-[#F8F2EA]',
      cardBorder: 'border-black',
      headerBg: 'bg-[#FE3F00]',
      accentText: 'text-[#FE3F00]',
      badge: 'bg-[#FEFCFB] text-black border-black',
      stampBorder: 'border-[#FE3F00]',
      stampText: 'text-[#FE3F00]',
      ring: 'focus-visible:ring-black',
      selectedCard: 'bg-[#F8F2EA] border-black',
    },
    palette: {
      background: '#F8F2EA',
      backgroundEnd: '#F8F2EA',
      surface: '#FEFCFB',
      border: '#000000',
      accent: '#FE3F00',
      text: '#000000',
      mutedText: '#525252',
      stamp: '#FE3F00',
      badgeBg: '#F8F2EA',
      badgeText: '#000000',
    },
  },
  {
    id: 'ceia',
    label: 'Ceia',
    description: 'Verde pinheiro limpo, contraste firme e clima acolhedor.',
    styles: {
      cardBg: 'bg-[#EDF4EE]',
      cardBorder: 'border-black',
      headerBg: 'bg-[#1D6340]',
      accentText: 'text-[#1D6340]',
      badge: 'bg-[#FEFCFB] text-black border-black',
      stampBorder: 'border-[#1D6340]',
      stampText: 'text-[#1D6340]',
      ring: 'focus-visible:ring-black',
      selectedCard: 'bg-[#EDF4EE] border-black',
    },
    palette: {
      background: '#EDF4EE',
      backgroundEnd: '#EDF4EE',
      surface: '#FEFCFB',
      border: '#000000',
      accent: '#1D6340',
      text: '#000000',
      mutedText: '#3F5246',
      stamp: '#1D6340',
      badgeBg: '#EDF4EE',
      badgeText: '#000000',
    },
  },
  {
    id: 'estrela',
    label: 'Estrela',
    description: 'Ocre quente, papel claro e acento dourado escuro.',
    styles: {
      cardBg: 'bg-[#FAF3DF]',
      cardBorder: 'border-black',
      headerBg: 'bg-[#C98A00]',
      accentText: 'text-[#9A6700]',
      badge: 'bg-[#FEFCFB] text-black border-black',
      stampBorder: 'border-[#9A6700]',
      stampText: 'text-[#9A6700]',
      ring: 'focus-visible:ring-black',
      selectedCard: 'bg-[#FAF3DF] border-black',
    },
    palette: {
      background: '#FAF3DF',
      backgroundEnd: '#FAF3DF',
      surface: '#FEFCFB',
      border: '#000000',
      accent: '#9A6700',
      text: '#000000',
      mutedText: '#5C4D2E',
      stamp: '#9A6700',
      badgeBg: '#FAF3DF',
      badgeText: '#000000',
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
