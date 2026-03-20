import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost"
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 ease-in-out hover:scale-[1.02] disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-black text-white px-6 py-3": variant === "primary",
            "bg-primary-300 text-gray-900 px-6 py-3": variant === "secondary",
            "border border-black bg-transparent px-6 py-3": variant === "ghost",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"
