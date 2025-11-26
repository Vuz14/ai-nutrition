export default function CalorieResult({ result, loading }) {
  if (loading) {
    return (
      <div className="bg-surface-alt rounded-lg p-8 text-center">
        <div className="inline-block animate-spin">
          <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </div>
        <p className="mt-4 text-foreground-muted">Analyzing food image...</p>
      </div>
    )
  }

  if (!result) return null

  return (
    <div className="bg-white rounded-lg p-8 shadow-sm border border-border">
      <h3 className="text-2xl font-bold mb-6">Analysis Result</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-surface rounded-lg p-6">
          <div className="text-sm text-foreground-muted mb-2">Food Name</div>
          <div className="text-2xl font-bold text-primary">{result.foodName || "Unknown"}</div>
        </div>

        <div className="bg-surface rounded-lg p-6">
          <div className="text-sm text-foreground-muted mb-2">Confidence</div>
          <div className="text-2xl font-bold text-secondary">{(result.confidence * 100).toFixed(0)}%</div>
        </div>

        <div className="bg-surface rounded-lg p-6">
          <div className="text-sm text-foreground-muted mb-2">Calories</div>
          <div className="text-2xl font-bold text-success">{result.calories} kcal</div>
        </div>

        <div className="bg-surface rounded-lg p-6">
          <div className="text-sm text-foreground-muted mb-2">Portion Size</div>
          <div className="text-2xl font-bold">{result.portionSize || "Standard"}</div>
        </div>
      </div>

      {result.macros && (
        <div className="mt-6 bg-surface rounded-lg p-6">
          <h4 className="font-semibold mb-4">Macronutrients</h4>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <div className="text-sm text-foreground-muted">Protein</div>
              <div className="text-xl font-bold text-primary">{result.macros.protein}g</div>
            </div>
            <div>
              <div className="text-sm text-foreground-muted">Carbs</div>
              <div className="text-xl font-bold text-secondary">{result.macros.carbs}g</div>
            </div>
            <div>
              <div className="text-sm text-foreground-muted">Fat</div>
              <div className="text-xl font-bold text-warning">{result.macros.fat}g</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
