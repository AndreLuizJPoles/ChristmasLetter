import { cn } from '@/lib/utils'
import type { LetterThemeId } from '@/types/letter'

export function SantaHatMark({ className }: ArtProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 36"
      className={cn('h-8 w-9', className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6 25C9 12 18 5 29 7L34 15L26 14C24 17 24 21 26 25H6Z"
        fill="#E02E24"
        stroke="#141210"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect
        x="4"
        y="24"
        width="25"
        height="7"
        rx="3.5"
        fill="#FFFCF5"
        stroke="#141210"
        strokeWidth="2.5"
      />
      <circle
        cx="34"
        cy="16"
        r="4"
        fill="#FFD23F"
        stroke="#141210"
        strokeWidth="2.5"
      />
    </svg>
  )
}

export function ThemeIllustration({ themeId, className }: ThemeIllustrationProps) {
  if (themeId === 'neve') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        className={cn('h-8 w-8', className)}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="4"
          fill="#66C7F4"
          stroke="#141210"
          strokeWidth="2.4"
        />
        <path
          d="M18 7V29M7 18H29M10.5 10.5L25.5 25.5M25.5 10.5L10.5 25.5"
          stroke="#141210"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle
          cx="18"
          cy="18"
          r="3.5"
          fill="#FFFCF5"
          stroke="#141210"
          strokeWidth="2.2"
        />
      </svg>
    )
  }

  if (themeId === 'ceia') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        className={cn('h-8 w-8', className)}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="4"
          fill="#2EC46B"
          stroke="#141210"
          strokeWidth="2.4"
        />
        <path
          d="M18 7L26 17H21.5L28 25H8L14.5 17H10L18 7Z"
          fill="#FFFCF5"
          stroke="#141210"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <rect
          x="16"
          y="25"
          width="4"
          height="4.5"
          fill="#FFD23F"
          stroke="#141210"
          strokeWidth="2"
        />
      </svg>
    )
  }

  if (themeId === 'estrela') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        className={cn('h-8 w-8', className)}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="4"
          fill="#FFD23F"
          stroke="#141210"
          strokeWidth="2.4"
        />
        <path
          d="M18 7L21 14L28.5 14.7L22.8 19.6L24.5 27L18 23.1L11.5 27L13.2 19.6L7.5 14.7L15 14L18 7Z"
          fill="#FFFCF5"
          stroke="#141210"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      className={cn('h-8 w-8', className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="4"
        fill="#E02E24"
        stroke="#141210"
        strokeWidth="2.4"
      />
      <path
        d="M9 22C11 13 17 9 25 10L28 15L22 14.5C21 17 21 19.5 22 22H9Z"
        fill="#FFD23F"
        stroke="#141210"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect
        x="8"
        y="22"
        width="16"
        height="5"
        rx="2.5"
        fill="#FFFCF5"
        stroke="#141210"
        strokeWidth="2.2"
      />
      <circle
        cx="28"
        cy="16"
        r="2.8"
        fill="#FFFCF5"
        stroke="#141210"
        strokeWidth="2"
      />
    </svg>
  )
}

export function ScallopedStamp({ className }: ArtProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative inline-flex h-24 w-20 flex-col items-center justify-between border-2 border-foreground bg-[#FFFCF5] p-1.5 shadow-brutal-sm',
        className
      )}
    >
      <div className="flex h-full w-full flex-col items-center justify-between border border-dashed border-foreground bg-[#FFE3DF] px-1 py-1.5">
        <span className="text-[9px] font-black uppercase tracking-wider text-[#C62219]">
          Polo Norte
        </span>

        <svg
          viewBox="0 0 40 42"
          className="h-9 w-9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 3L22.2 8.5L28 8.8L23.5 12.4L25 18L20 14.8L15 18L16.5 12.4L12 8.8L17.8 8.5L20 3Z"
            fill="#FFD23F"
            stroke="#141210"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M20 13L30 25H23.5L32 34H8L16.5 25H10L20 13Z"
            fill="#2EC46B"
            stroke="#141210"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect
            x="17.5"
            y="34"
            width="5"
            height="5.5"
            fill="#E02E24"
            stroke="#141210"
            strokeWidth="1.8"
          />
        </svg>

        <span className="text-[10px] font-extrabold text-foreground">
          Dezembro
        </span>
      </div>
    </div>
  )
}

export function WavyPostmark({ className }: ArtProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 92 34"
      className={cn('h-7 w-20', className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2 7C12 2 22 12 32 7C42 2 52 12 62 7C72 2 82 12 90 7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M2 17C12 12 22 22 32 17C42 12 52 22 62 17C72 12 82 22 90 17"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M2 27C12 22 22 32 32 27C42 22 52 32 62 27C72 22 82 32 90 27"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export interface ArtProps {
  className?: string
}

export interface ThemeIllustrationProps {
  themeId: LetterThemeId
  className?: string
}
