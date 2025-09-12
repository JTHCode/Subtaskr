import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const inputVariants = cva(
  "flex w-full rounded-md border bg-transparent px-3 py-2 text-sm shadow-1 transition-all duration-fast file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "border-neutral-300 focus-visible:border-ring",
        error: "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20",
        warning: "border-warning focus-visible:border-warning focus-visible:ring-warning/20",
        success: "border-success focus-visible:border-success focus-visible:ring-success/20",
      },
      size: {
        sm: "h-8 px-2 text-xs",
        default: "h-9 px-3 text-sm",
        lg: "h-10 px-4 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  helperText?: string
  errorMessage?: string
  warningMessage?: string
  successMessage?: string
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ 
    className, 
    type, 
    variant, 
    size, 
    leftIcon, 
    rightIcon, 
    helperText, 
    errorMessage, 
    warningMessage, 
    successMessage,
    ...props 
  }, ref) => {
    const inputVariant = errorMessage ? "error" : warningMessage ? "warning" : successMessage ? "success" : variant
    const message = errorMessage || warningMessage || successMessage

    return (
      <div className="w-full">
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {leftIcon}
            </div>
          )}
          <input
            type={type}
            className={cn(
              inputVariants({ variant: inputVariant, size, className }),
              leftIcon && "pl-9",
              rightIcon && "pr-9"
            )}
            ref={ref}
            data-slot="input"
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {rightIcon}
            </div>
          )}
        </div>
        {(message || helperText) && (
          <div className="mt-1 text-xs">
            {message && (
              <span className={cn(
                "text-destructive",
                warningMessage && "text-warning",
                successMessage && "text-success"
              )}>
                {message}
              </span>
            )}
            {!message && helperText && (
              <span className="text-muted-foreground">{helperText}</span>
            )}
          </div>
        )}
      </div>
    )
  }
)
Input.displayName = "Input"

export { Input, inputVariants }
