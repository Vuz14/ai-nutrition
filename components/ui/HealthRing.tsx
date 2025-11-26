interface HealthRingProps {
  percentage: number
  label: string
  value: string | number
  variant?: "pink" | "cyan" | "purple" | "green"
  size?: "sm" | "md" | "lg"
}

export function HealthRing({ percentage, label, value, variant = "pink", size = "md" }: HealthRingProps) {
  const colors = {
    pink: { bg: "#FFE5E5", ring: "#FF7EB3" },
    cyan: { bg: "#E0F7FF", ring: "#7BDFF2" },
    purple: { bg: "#F3E5FF", ring: "#C3AED6" },
    green: { bg: "#E5FFE5", ring: "#4CAF50" },
  }

  const sizes = {
    sm: "w-20 h-20",
    md: "w-32 h-32",
    lg: "w-48 h-48",
  }

  const fontSize = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
  }

  const circumference = 2 * Math.PI * 45
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className={`flex flex-col items-center justify-center ${sizes[size]}`}>
      <svg
        className="transform -rotate-90"
        width={size === "sm" ? 80 : size === "md" ? 128 : 192}
        height={size === "sm" ? 80 : size === "md" ? 128 : 192}
      >
        <circle
          cx={size === "sm" ? 40 : size === "md" ? 64 : 96}
          cy={size === "sm" ? 40 : size === "md" ? 64 : 96}
          r="45"
          fill="none"
          stroke={colors[variant].bg}
          strokeWidth="12"
        />
        <circle
          cx={size === "sm" ? 40 : size === "md" ? 64 : 96}
          cy={size === "sm" ? 40 : size === "md" ? 64 : 96}
          r="45"
          fill="none"
          stroke={colors[variant].ring}
          strokeWidth="12"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute text-center">
        <p className={`font-bold ${fontSize[size]} text-gray-900`}>{percentage}%</p>
        <p className="text-sm text-gray-600">{label}</p>
      </div>
      <p className="text-center mt-4 text-gray-700 font-medium">{value}</p>
    </div>
  )
}
