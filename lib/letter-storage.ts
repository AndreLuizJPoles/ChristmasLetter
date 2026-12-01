import {
  isValidThemeId,
  MAX_CUSTOM_GIFT_LENGTH,
  MAX_GIFTS,
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
} from '@/lib/letter-schema'
import type { LetterFormValues, SavedLetter } from '@/types/letter'

export const LETTER_STORAGE_KEY = 'christmas-letter:saved-letter:v1'

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

function isValidSavedLetter(value: unknown): value is SavedLetter {
  if (!value || typeof value !== 'object') return false

  const candidate = value as Record<string, unknown>
  const hasValidName =
    typeof candidate.name === 'string' && candidate.name.length <= MAX_NAME_LENGTH
  if (!hasValidName) return false

  if (!isValidThemeId(candidate.theme)) return false

  const hasValidGifts =
    Array.isArray(candidate.gifts) &&
    candidate.gifts.length <= MAX_GIFTS &&
    candidate.gifts.every(
      (item) =>
        typeof item === 'string' &&
        item.trim().length >= 1 &&
        item.length <= MAX_CUSTOM_GIFT_LENGTH
    )
  if (!hasValidGifts) return false

  const hasValidMessage =
    typeof candidate.message === 'string' &&
    candidate.message.trim().length >= 1 &&
    candidate.message.length <= MAX_MESSAGE_LENGTH
  if (!hasValidMessage) return false

  const hasValidDate =
    typeof candidate.createdAt === 'string' && !Number.isNaN(Date.parse(candidate.createdAt))
  if (!hasValidDate) return false

  return true
}

export function saveLetter(values: LetterFormValues): SavedLetter {
  const cleanedGifts = values.gifts
    .map((item) => item.trim().slice(0, MAX_CUSTOM_GIFT_LENGTH))
    .filter((item) => item.length > 0)
    .slice(0, MAX_GIFTS)

  const savedLetter: SavedLetter = {
    name: (values.name ?? '').trim().slice(0, MAX_NAME_LENGTH),
    theme: values.theme,
    gifts: cleanedGifts,
    message: values.message.trim().slice(0, MAX_MESSAGE_LENGTH),
    createdAt: new Date().toISOString(),
  }

  if (!isBrowser()) return savedLetter

  try {
    window.localStorage.setItem(LETTER_STORAGE_KEY, JSON.stringify(savedLetter))
  } catch {
    return savedLetter
  }

  return savedLetter
}

export function getSavedLetter(): SavedLetter | null {
  if (!isBrowser()) return null

  try {
    const rawValue = window.localStorage.getItem(LETTER_STORAGE_KEY)
    if (!rawValue) return null

    const parsed: unknown = JSON.parse(rawValue)
    if (!isValidSavedLetter(parsed)) return null

    return parsed
  } catch {
    return null
  }
}

export function clearSavedLetter(): void {
  if (!isBrowser()) return

  try {
    window.localStorage.removeItem(LETTER_STORAGE_KEY)
  } catch {
    return
  }
}

export function hasSavedLetter(): boolean {
  return getSavedLetter() !== null
}
