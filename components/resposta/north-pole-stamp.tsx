import { WavyPostmark } from '@/components/ui/postal-art'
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
      className={cn('inline-flex items-center gap-1.5', className)}
    >
      <WavyPostmark
        className={cn('hidden opacity-80 sm:block', themeOption.styles.stampText)}
      />

      <div
        className={cn(
          'inline-flex -rotate-2 flex-col items-center rounded-sm border-2 bg-[#FFFCF5] px-3.5 py-2 text-center shadow-brutal-sm',
          themeOption.styles.stampBorder,
          themeOption.styles.stampText
        )}
      >
        <div
          className={cn(
            'flex flex-col items-center border border-dashed px-2.5 py-1.5',
            themeOption.styles.stampBorder
          )}
        >
          <span className="text-[11px] font-black uppercase tracking-wider">
            {stampTitle}
          </span>

          <span
            aria-hidden="true"
            className={cn(
              'my-1.5 h-px w-full border-t',
              themeOption.styles.stampBorder
            )}
          />

          <span className="font-serif text-xs font-bold text-foreground">
            {sentDateLabel}
          </span>

          {stampSubtitle && (
            <span className="mt-0.5 text-[10px] font-medium opacity-85">
              {stampSubtitle}
            </span>
          )}
        </div>
      </div>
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
