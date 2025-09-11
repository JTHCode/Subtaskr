import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface FocusRingProps {
  children: ReactNode
  className?: string
  asChild?: boolean
}

export function FocusRing({ children, className, asChild = false }: FocusRingProps) {
  const focusClasses = cn(
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
    'focus-visible:ring-offset-background',
    className
  )

  if (asChild && children && typeof children === 'object' && 'type' in children) {
    return (
      <div className={focusClasses}>
        {children}
      </div>
    )
  }

  return (
    <div className={focusClasses}>
      {children}
    </div>
  )
}
