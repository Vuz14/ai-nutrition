import type React from "react"

interface AppleCardProps {
  children: React.ReactNode
  className?: string
  gradient?: boolean
  interactive?: boolean
  onClick?: () => void
}

export function AppleCard({
  children,
  className = "",
  gradient = false,
  interactive = false,
  onClick,
}: AppleCardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        rounded-3xl backdrop-blur-xl border border-white/20
        ${gradient ? "bg-gradient-to-br from-white/40 to-white/10" : "bg-white/60"}
        ${interactive || onClick ? "hover:scale-[1.02] hover:bg-white/70 cursor-pointer" : ""}
        transition-all duration-300 ease-out
        shadow-sm
        ${className}
      `}
    >
      {children}
    </div>
  )
}
