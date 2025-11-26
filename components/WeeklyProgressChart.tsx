"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface WeeklyProgressChartProps {
  data: Array<{
    day: string
    calories: number
    goal: number
  }>
}

export default function WeeklyProgressChart({ data }: WeeklyProgressChartProps) {
  return (
    <div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
          <XAxis dataKey="day" stroke="#999" />
          <YAxis stroke="#999" />
          <Tooltip contentStyle={{ backgroundColor: "#fff", borderRadius: "12px", border: "1px solid #e5e5e5" }} />
          <Line
            type="monotone"
            dataKey="calories"
            stroke="#7BDFF2"
            strokeWidth={2}
            dot={{ fill: "#7BDFF2", r: 4 }}
            name="Consumed"
          />
          <Line
            type="monotone"
            dataKey="goal"
            stroke="#FFB3D9"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ fill: "#FFB3D9", r: 4 }}
            name="Daily Goal"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
