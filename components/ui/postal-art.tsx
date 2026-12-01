import { cn } from '@/lib/utils'

export function ScallopedStamp({ className }: ScallopedStampProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative inline-flex h-24 w-20 flex-col items-center justify-between border-2 border-foreground bg-[#FCF9F2] p-1.5 shadow-brutal-sm',
        className
      )}
    >
      <div className="flex h-full w-full flex-col items-center justify-between border border-dashed border-foreground/70 bg-[#F8EAE3] px-1 py-1.5">
        <span className="text-[9px] font-bold uppercase tracking-wider text-[#9B2218]">
          Polo Norte
        </span>

        <svg
          viewBox="0 0 40 42"
          className="h-9 w-9 text-[#1B5134]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 3L22.2 8.5L28 8.8L23.5 12.4L25 18L20 14.8L15 18L16.5 12.4L12 8.8L17.8 8.5L20 3Z"
            fill="#E8B838"
            stroke="#1B1714"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M20 13L30 25H23.5L32 34H8L16.5 25H10L20 13Z"
            fill="#256B45"
            stroke="#1B1714"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <rect
            x="17.5"
            y="34"
            width="5"
            height="5.5"
            fill="#8A522B"
            stroke="#1B1714"
            strokeWidth="1.6"
          />
        </svg>

        <span className="font-serif text-[10px] font-bold italic text-foreground">
          Dezembro
        </span>
      </div>
    </div>
  )
}

export function WavyPostmark({ className }: WavyPostmarkProps) {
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
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M2 17C12 12 22 22 32 17C42 12 52 22 62 17C72 12 82 22 90 17"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M2 27C12 22 22 32 32 27C42 22 52 32 62 27C72 22 82 32 90 27"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export interface ScallopedStampProps {
  className?: string
}

export interface WavyPostmarkProps {
  className?: string
}
