interface MacroBadgeProps {
  label: string
  value: number
  unit: string
  color?: string
}

export function MacroBadge({ label, value, unit, color = "bg-blue-100" }: MacroBadgeProps) {
  return (
    <div className={`${color} rounded-2xl px-4 py-3 text-center backdrop-blur-sm`}>
      <p className="text-sm text-gray-600 font-medium">{label}</p>
      <p className="text-2xl font-bold text-gray-900">
        {value}
        {unit}
      </p>
    </div>
  )
}
