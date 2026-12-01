export type LetterThemeId = 'neve' | 'polo-norte' | 'ceia' | 'estrela'

export interface ThemePalette {
  background: string
  backgroundEnd: string
  surface: string
  border: string
  accent: string
  text: string
  mutedText: string
  stamp: string
  badgeBg: string
  badgeText: string
}

export interface ThemeStyles {
  cardBg: string
  cardBorder: string
  headerBg: string
  accentText: string
  badge: string
  stampBorder: string
  stampText: string
  ring: string
  selectedCard: string
}

export interface ThemeOption {
  id: LetterThemeId
  label: string
  description: string
  styles: ThemeStyles
  palette: ThemePalette
}

export interface GiftOption {
  id: string
  label: string
}

export interface LetterFormValues {
  name?: string
  theme: LetterThemeId
  gifts: string[]
  message: string
}

export interface SavedLetter {
  name: string
  theme: LetterThemeId
  gifts: string[]
  message: string
  createdAt: string
}

export interface GeneratedReply {
  theme: LetterThemeId
  recipientName: string
  greeting: string
  paragraphs: string[]
  giftsSummary: string
  closing: string
  signature: string
  stampTitle: string
  stampSubtitle: string
}

export interface DownloadReplyImageParams {
  reply: GeneratedReply
  sentDateLabel: string
  fileName?: string
}
