import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const textareaVariants = cva(
  "flex min-h-[60px] w-full rounded-md border bg-transparent px-3 py-2 text-sm shadow-1 transition-all duration-fast placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none",
  {
    variants: {
      variant: {
        default: "border-neutral-300 focus-visible:border-ring",
        error: "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20",
        warning: "border-warning focus-visible:border-warning focus-visible:ring-warning/20",
        success: "border-success focus-visible:border-success focus-visible:ring-success/20",
      },
      size: {
        sm: "min-h-[40px] px-2 text-xs",
        default: "min-h-[60px] px-3 text-sm",
        lg: "min-h-[80px] px-4 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariants> {
  helperText?: string
  errorMessage?: string
  warningMessage?: string
  successMessage?: string
  resize?: boolean
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ 
    className, 
    variant, 
    size, 
    helperText, 
    errorMessage, 
    warningMessage, 
    successMessage,
    resize = false,
    ...props 
  }, ref) => {
    const textareaVariant = errorMessage ? "error" : warningMessage ? "warning" : successMessage ? "success" : variant
    const message = errorMessage || warningMessage || successMessage

    return (
      <div className="w-full">
        <textarea
          className={cn(
            textareaVariants({ variant: textareaVariant, size, className }),
            resize && "resize-y"
          )}
          ref={ref}
          data-slot="textarea"
          {...props}
        />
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
Textarea.displayName = "Textarea"

export { Textarea, textareaVariants }