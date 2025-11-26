"""
Nutrition recommendation API endpoint
"""

from flask import Blueprint, request, jsonify
from typing import Dict, Any, List
from backend.utils.calculator import calculate_macros
import logging

logger = logging.getLogger(__name__)

nutrition_bp = Blueprint("nutrition", __name__, url_prefix="/api/nutrition")


def generate_meal_plan(tdee: float, macros: Dict[str, float], goal: str) -> List[Dict]:
    """
    Generate sample meal plan based on TDEE and macros

    Args:
        tdee: Daily calorie target
        macros: Macro distribution
        goal: Health goal

    Returns:
        List of meal suggestions
    """
    meals = [
        {
            "time": "breakfast",
            "calories": tdee * 0.25,
            "examples": [
                "Oatmeal with berries and almonds",
                "Eggs with whole wheat toast",
                "Protein pancakes with honey",
            ],
        },
        {
            "time": "snack1",
            "calories": tdee * 0.10,
            "examples": ["Greek yogurt", "Protein bar", "Apple with peanut butter"],
        },
        {
            "time": "lunch",
            "calories": tdee * 0.35,
            "examples": [
                "Grilled chicken with brown rice and vegetables",
                "Salmon with sweet potato",
                "Lean beef with pasta",
            ],
        },
        {
            "time": "snack2",
            "calories": tdee * 0.10,
            "examples": ["Almonds", "Protein shake", "Rice cakes"],
        },
        {
            "time": "dinner",
            "calories": tdee * 0.20,
            "examples": [
                "White fish with quinoa",
                "Turkey breast with vegetables",
                "Tofu with brown rice",
            ],
        },
    ]

    return meals


def generate_exercise_recommendations(goal: str, activity_level: str) -> Dict[str, Any]:
    """
    Generate exercise recommendations based on goal

    Args:
        goal: Health goal
        activity_level: Current activity level

    Returns:
        Exercise recommendations
    """
    exercise_plans = {
        "lose_weight": {
            "cardio": "150-300 min/week at moderate intensity",
            "strength": "2-3 days/week",
            "focus": "High calorie burn with strength maintenance",
        },
        "gain_weight": {
            "cardio": "30-60 min/week light intensity",
            "strength": "4-5 days/week heavy lifting",
            "focus": "Progressive overload, compound movements",
        },
        "build_muscle": {
            "cardio": "75-150 min/week moderate intensity",
            "strength": "4-5 days/week",
            "focus": "Hypertrophy training, progressive overload",
        },
        "maintain": {
            "cardio": "150 min/week moderate intensity",
            "strength": "2-3 days/week",
            "focus": "Overall fitness and health",
        },
    }

    return exercise_plans.get(
        goal,
        exercise_plans["maintain"],
    )


@nutrition_bp.route("/recommend", methods=["POST"])
def get_nutrition_recommendation() -> tuple:
    """
    Get personalized nutrition recommendation

    Request body:
        {
            "weight": 70,
            "height": 170,
            "age": 30,
            "gender": "male",
            "activity_level": "moderate",
            "goal": "maintain"
        }

    Returns:
        JSON with meal plan, macros, exercise recommendations
    """
    try:
        data = request.json

        if not data:
            return (
                jsonify({"error": "No data provided"}),
                400,
            )

        # Extract fields
        weight = data.get("weight")
        height = data.get("height")
        age = data.get("age", 30)
        gender = data.get("gender", "male")
        activity_level = data.get("activity_level", "moderate")
        goal = data.get("goal", "maintain")

        if not weight or not height:
            return (
                jsonify({"error": "Weight and height required"}),
                400,
            )

        # Calculate TDEE and macros
        from backend.utils.calculator import calculate_tdee

        tdee = calculate_tdee(weight, height, age, gender, activity_level)
        macros = calculate_macros(tdee, goal)

        # Generate recommendations
        meal_plan = generate_meal_plan(tdee, macros, goal)
        exercises = generate_exercise_recommendations(goal, activity_level)

        result: Dict[str, Any] = {
            "daily_calories": round(tdee),
            "macros": macros,
            "meal_plan": meal_plan,
            "exercises": exercises,
            "tips": [
                "Stay hydrated - drink at least 2-3 liters of water daily",
                "Get 7-9 hours of quality sleep",
                "Eat protein with every meal",
                "Plan meals ahead for better nutrition adherence",
            ],
        }

        return jsonify(result), 200

    except Exception as e:
        logger.error(f"Nutrition recommendation error: {str(e)}")
        return (
            jsonify({"error": "Internal server error"}),
            500,
        )
