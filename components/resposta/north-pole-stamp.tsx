import { cn } from '@/lib/utils'
import type { ThemeOption } from '@/types/letter'

export function NorthPoleStamp({
  themeOption,
  sentDateLabel,
  stampTitle = 'Recebido no Polo Norte',
  stampSubtitle,
  className,
}: NorthPoleStampProps) {
  return (
    <div
      aria-label={`${stampTitle} em ${sentDateLabel}`}
      className={cn(
        'inline-flex flex-col items-center border-2 bg-[#FEFCFB] px-4 py-2.5 text-center',
        themeOption.styles.stampBorder,
        className
      )}
    >
      <span
        className={cn(
          'text-[10px] font-bold uppercase tracking-widest',
          themeOption.styles.stampText
        )}
      >
        {stampTitle}
      </span>

      <span
        aria-hidden="true"
        className="my-1.5 h-px w-full bg-black/15"
      />

      <span className="text-xs font-semibold text-black">
        {sentDateLabel}
      </span>

      {stampSubtitle && (
        <span className="mt-0.5 text-[10px] text-black/60">
          {stampSubtitle}
        </span>
      )}
    </div>
  )
}

export interface NorthPoleStampProps {
  themeOption: ThemeOption
  sentDateLabel: string
  stampTitle?: string
  stampSubtitle?: string
  className?: string
}
