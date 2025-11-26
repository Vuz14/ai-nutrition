import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navigation from "./components/Navigation"
import HomePage from "./pages/HomePage"
import BMIPage from "./pages/BMIPage"
import FoodAnalysisPage from "./pages/FoodAnalysisPage"
import NutritionAdvicePage from "./pages/NutritionAdvicePage"
import HistoryPage from "./pages/HistoryPage"
import DashboardPage from "./pages/DashboardPage"

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/bmi" element={<BMIPage />} />
            <Route path="/food-analysis" element={<FoodAnalysisPage />} />
            <Route path="/nutrition-advice" element={<NutritionAdvicePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/history" element={<HistoryPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}
