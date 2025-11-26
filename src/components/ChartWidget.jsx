import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

export default function ChartWidget({ type = "line", data, title, dataKey, xKey = "name" }) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-surface-alt rounded-lg p-8 text-center text-foreground-muted h-80">
        <p>No data available</p>
      </div>
    )
  }

  const COLORS = ["#06b6d4", "#3b82f6", "#f97316", "#10b981", "#f59e0b", "#ef4444"]

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-border">
      {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
      <ResponsiveContainer width="100%" height={300}>
        {type === "line" && (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey={xKey} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#06b6d4" strokeWidth={2} dot={{ fill: "#06b6d4" }} />
          </LineChart>
        )}
        {type === "bar" && (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey={xKey} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey={dataKey} fill="#06b6d4" />
          </BarChart>
        )}
        {type === "pie" && (
          <PieChart>
            <Pie data={data} dataKey={dataKey} nameKey={xKey} cx="50%" cy="50%" outerRadius={100} label>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}
