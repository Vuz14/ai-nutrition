"use client"

import type React from "react"

interface GradientButtonProps {
  children: React.ReactNode
  variant?: "pink" | "cyan" | "purple" | "default"
  onClick?: () => void
  className?: string
  disabled?: boolean
  type?: "button" | "submit"
}

export function GradientButton({
  children,
  variant = "default",
  onClick,
  className = "",
  disabled = false,
  type = "button",
}: GradientButtonProps) {
  const variants = {
    pink: "bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600",
    cyan: "bg-gradient-to-r from-cyan-300 to-teal-300 hover:from-cyan-400 hover:to-teal-400",
    purple: "bg-gradient-to-r from-purple-300 to-slate-300 hover:from-purple-400 hover:to-slate-400",
    default: "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700",
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${variants[variant]}
        text-white font-semibold py-3 px-6 rounded-2xl
        transition-all duration-300 ease-out
        shadow-md hover:shadow-lg
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {children}
    </button>
  )
}
