import { Link } from "react-router-dom"

export default function Navigation() {
  return (
    <nav className="bg-white border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-8">
          <Link to="/" className="font-bold text-2xl text-primary">
            HealthAI
          </Link>
          <div className="flex items-center gap-6 overflow-x-auto">
            <Link to="/bmi" className="text-sm font-medium hover:text-primary transition">
              BMI & Health
            </Link>
            <Link to="/food-analysis" className="text-sm font-medium hover:text-primary transition">
              Food Analysis
            </Link>
            <Link to="/nutrition-advice" className="text-sm font-medium hover:text-primary transition">
              Advice
            </Link>
            <Link to="/dashboard" className="text-sm font-medium hover:text-primary transition">
              Dashboard
            </Link>
            <Link to="/history" className="text-sm font-medium hover:text-primary transition">
              History
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
