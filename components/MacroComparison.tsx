"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface MacroComparisonProps {
  consumed: {
    protein: number
    carbs: number
    fat: number
  }
  recommended?: {
    protein: number
    carbs: number
    fat: number
  }
}

export default function MacroComparison({ consumed, recommended }: MacroComparisonProps) {
  const data = [
    {
      name: "Protein (g)",
      consumed: consumed.protein,
      recommended: recommended?.protein || consumed.protein * 1.2,
    },
    {
      name: "Carbs (g)",
      consumed: consumed.carbs,
      recommended: recommended?.carbs || consumed.carbs * 1.2,
    },
    {
      name: "Fat (g)",
      consumed: consumed.fat,
      recommended: recommended?.fat || consumed.fat * 1.2,
    },
  ]

  return (
    <div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
          <XAxis dataKey="name" stroke="#999" />
          <YAxis stroke="#999" />
          <Tooltip contentStyle={{ backgroundColor: "#fff", borderRadius: "12px", border: "1px solid #e5e5e5" }} />
          <Legend />
          <Bar dataKey="consumed" fill="#7BDFF2" radius={[8, 8, 0, 0]} />
          <Bar dataKey="recommended" fill="#FFB3D9" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
