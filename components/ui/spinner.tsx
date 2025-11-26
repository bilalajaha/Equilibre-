import type React from "react"
import { cn } from "@/lib/utils"

interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg"
  color?: "primary" | "secondary" | "accent" | "success" | "warning" | "error"
}

export function Spinner({ size = "md", color = "primary", className, ...props }: SpinnerProps) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-10 h-10",
    lg: "w-16 h-16",
  }

  const colorClasses = {
    primary: "text-teal-500",
    secondary: "text-blue-500",
    accent: "text-purple-500",
    success: "text-green-500",
    warning: "text-amber-500",
    error: "text-red-500",
  }

  return (
    <div className={cn("inline-block animate-spin", sizeClasses[size], colorClasses[color], className)} {...props}>
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </div>
  )
}
