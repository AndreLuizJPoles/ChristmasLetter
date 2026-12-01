import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-none border-2 text-sm font-medium tracking-tight ring-offset-background transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'border-[#FE3F00] bg-[#FE3F00] text-[#F8F2EA] hover:border-black hover:bg-black hover:text-[#F8F2EA]',
        destructive:
          'border-transparent bg-transparent text-black/65 hover:border-black hover:bg-black hover:text-[#F8F2EA]',
        outline:
          'border-black bg-transparent text-black hover:bg-black hover:text-[#F8F2EA]',
        secondary:
          'border-black bg-black text-[#F8F2EA] hover:border-[#FE3F00] hover:bg-[#FE3F00] hover:text-[#F8F2EA]',
        ghost:
          'border-transparent bg-transparent text-black hover:bg-black/5',
        link: 'border-transparent bg-transparent px-0 text-black underline decoration-1 underline-offset-4 hover:text-[#FE3F00]',
      },
      size: {
        default: 'h-12 px-6 py-3',
        sm: 'h-10 px-4 py-2 text-sm',
        lg: 'h-13 px-8 py-3.5 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ className, variant, size, asChild = false, ...props }, ref) {
    const Comp = asChild ? Slot : 'button'

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export { Button, buttonVariants }
