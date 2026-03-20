import * as React from "react"
import { cn } from "@/lib/utils"

export function Card({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-xl bg-white shadow-soft-md overflow-hidden", className)}
      {...props}
    >
      {children}
    </div>
  )
}
