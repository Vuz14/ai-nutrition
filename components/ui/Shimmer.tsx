interface ShimmerProps {
  className?: string
}

export function Shimmer({ className = "" }: ShimmerProps) {
  return (
    <div
      className={`
      ${className}
      bg-gradient-to-r from-gray-100 via-white to-gray-100
      animate-pulse rounded-2xl
    `}
    >
      <style>{`
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
      `}</style>
    </div>
  )
}
