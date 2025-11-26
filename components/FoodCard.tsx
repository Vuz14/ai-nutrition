"use client"

export default function FoodCard({ food, onDelete }: { food: any; onDelete?: (id: number) => void }) {
  return (
    <div className="bg-card rounded-lg p-6 shadow-sm border border-border">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold">{food.foodName}</h3>
          <p className="text-sm text-muted-foreground">{food.timestamp}</p>
        </div>
        {onDelete && (
          <button
            onClick={() => onDelete(food.id)}
            className="text-destructive hover:bg-destructive/10 p-2 rounded-lg transition"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        )}
      </div>

      <div className="mt-4 grid grid-cols-4 gap-4">
        <div>
          <div className="text-xs text-muted-foreground">Calories</div>
          <div className="text-xl font-bold text-primary">{food.calories}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">Protein</div>
          <div className="text-lg font-semibold">{food.macros?.protein || food.protein || 0}g</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">Carbs</div>
          <div className="text-lg font-semibold">{food.macros?.carbs || food.carbs || 0}g</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">Fat</div>
          <div className="text-lg font-semibold">{food.macros?.fat || food.fat || 0}g</div>
        </div>
      </div>
    </div>
  )
}
