"use client"

export default function AdviceCard({ advice, loading }: { advice: any; loading: boolean }) {
  if (loading) {
    return (
      <div className="bg-muted rounded-lg p-8 text-center">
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
        <p className="mt-4 text-muted-foreground">Generating personalized advice...</p>
      </div>
    )
  }

  if (!advice) return null

  return (
    <div className="bg-card rounded-lg p-8 shadow-sm border border-border">
      <h3 className="text-2xl font-bold mb-8">Personalized Advice</h3>

      <div className="space-y-6">
        {advice.nutritionTips && (
          <div className="border-l-4 border-primary pl-6">
            <h4 className="font-bold text-lg mb-2">Nutrition Tips</h4>
            <p className="text-muted-foreground">{advice.nutritionTips}</p>
          </div>
        )}

        {advice.mealPlan && (
          <div className="border-l-4 border-blue-500 pl-6">
            <h4 className="font-bold text-lg mb-2">Recommended Meal Plan</h4>
            <p className="text-muted-foreground">{advice.mealPlan}</p>
          </div>
        )}

        {advice.workoutPlan && (
          <div className="border-l-4 border-green-500 pl-6">
            <h4 className="font-bold text-lg mb-2">Workout Routine</h4>
            <p className="text-muted-foreground">{advice.workoutPlan}</p>
          </div>
        )}

        {advice.healthAssessment && (
          <div className="border-l-4 border-orange-500 pl-6">
            <h4 className="font-bold text-lg mb-2">Health Assessment</h4>
            <p className="text-muted-foreground">{advice.healthAssessment}</p>
          </div>
        )}
      </div>
    </div>
  )
}
