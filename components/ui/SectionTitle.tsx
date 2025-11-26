interface SectionTitleProps {
  title: string
  subtitle?: string
  className?: string
}

export function SectionTitle({ title, subtitle, className = "" }: SectionTitleProps) {
  return (
    <div className={`mb-6 ${className}`}>
      <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 text-balance">{title}</h2>
      {subtitle && <p className="text-gray-600 text-base mt-2 text-pretty">{subtitle}</p>}
    </div>
  )
}
