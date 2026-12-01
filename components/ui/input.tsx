import * as React from 'react'

import { cn } from '@/lib/utils'

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input({ className, type, ...props }, ref) {
    return (
      <input
        type={type}
        className={cn(
          'flex h-12 w-full rounded-sm border-2 border-foreground bg-white px-3.5 py-2 text-base font-medium text-foreground ring-offset-background transition-shadow file:border-0 file:bg-transparent file:text-sm file:font-bold placeholder:text-foreground/45 focus-visible:shadow-brutal-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-45',
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = 'Input'

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

export { Input }
