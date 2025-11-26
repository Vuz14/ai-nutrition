"""
LLM-based personalized health advice generation using Gemini API
"""

from flask import Blueprint, request, jsonify
import google.generativeai as genai
import json
import re
import logging
from typing import Dict, Any

logger = logging.getLogger(__name__)

llm_bp = Blueprint("llm", __name__, url_prefix="/api/llm")


@llm_bp.route("/generate_advice", methods=["POST"])
def generate_personalized_advice() -> tuple:
    """
    Generate personalized health and nutrition advice using Gemini

    Request body:
        {
            "age": 30,
            "gender": "male",
            "height": 170,
            "weight": 70,
            "activity_level": "moderate",
            "goal": "maintain",
            "medical_conditions": [],
            "allergies": [],
            "preferences": ["vegetarian", "gluten-free"]
        }

    Returns:
        JSON with personalized meal plans, exercise routines, and health tips
    """
    try:
        data = request.json

        if not data:
            return (
                jsonify({"error": "No data provided"}),
                400,
            )

        # Extract health profile
        age = data.get("age", 30)
        gender = data.get("gender", "male")
        height = data.get("height", 170)
        weight = data.get("weight", 70)
        activity_level = data.get("activity_level", "moderate")
        goal = data.get("goal", "maintain")
        medical_conditions = data.get("medical_conditions", [])
        allergies = data.get("allergies", [])
        preferences = data.get("preferences", [])

        # Calculate BMI for context
        from backend.utils.calculator import calculate_bmi, calculate_tdee

        bmi = calculate_bmi(weight, height)
        tdee = calculate_tdee(weight, height, age, gender, activity_level)

        # Build detailed prompt for Gemini
        prompt = f"""As a professional nutritionist and fitness coach, provide detailed personalized health advice for:

USER PROFILE:
- Age: {age} years
- Gender: {gender}
- Height: {height} cm
- Weight: {weight} kg
- BMI: {bmi:.1f}
- Daily Calorie Need (TDEE): {tdee:.0f} kcal
- Activity Level: {activity_level}
- Health Goal: {goal}
- Medical Conditions: {', '.join(medical_conditions) if medical_conditions else 'None'}
- Food Allergies: {', '.join(allergies) if allergies else 'None'}
- Dietary Preferences: {', '.join(preferences) if preferences else 'No specific preferences'}

Please provide a comprehensive response in the following JSON format:
{{
    "executive_summary": "Brief overview of recommendations",
    "daily_plan": {{
        "target_calories": {tdee:.0f},
        "macros": {{
            "protein_grams": X,
            "carbs_grams": Y,
            "fat_grams": Z
        }}
    }},
    "three_day_meal_plan": [
        {{
            "day": 1,
            "meals": {{
                "breakfast": {{"food": "...", "calories": X}},
                "snack1": {{"food": "...", "calories": X}},
                "lunch": {{"food": "...", "calories": X}},
                "snack2": {{"food": "...", "calories": X}},
                "dinner": {{"food": "...", "calories": X}}
            }}
        }}
    ],
    "exercise_routine": {{
        "weekly_plan": "...",
        "focus_areas": ["..."],
        "duration": "..."
    }},
    "health_tips": ["tip1", "tip2", "tip3"],
    "warnings": ["Any important health warnings or contraindications"]
}}

Focus on practical, sustainable recommendations considering all provided constraints."""

        # Call Gemini API
        model = genai.GenerativeModel("gemini-1.5-flash")
        response = model.generate_content(prompt)

        # Parse response
        response_text = response.text
        json_match = re.search(r"\{.*\}", response_text, re.DOTALL)

        if json_match:
            result = json.loads(json_match.group())
        else:
            result = {
                "executive_summary": "Unable to generate detailed advice at this time",
                "daily_plan": {
                    "target_calories": tdee,
                    "macros": {
                        "protein_grams": round((tdee * 0.3) / 4),
                        "carbs_grams": round((tdee * 0.45) / 4),
                        "fat_grams": round((tdee * 0.25) / 9),
                    },
                },
                "three_day_meal_plan": [],
                "exercise_routine": {
                    "weekly_plan": "Consult a fitness professional",
                    "focus_areas": [],
                    "duration": "30-60 minutes",
                },
                "health_tips": [
                    "Stay hydrated",
                    "Get quality sleep",
                    "Manage stress",
                ],
                "warnings": [],
            }

        return jsonify(result), 200

    except json.JSONDecodeError as e:
        logger.error(f"JSON parsing error: {str(e)}")
        return (
            jsonify({"error": "Failed to parse LLM response"}),
            500,
        )
    except Exception as e:
        logger.error(f"LLM advice generation error: {str(e)}")
        return (
            jsonify({"error": "Internal server error"}),
            500,
        )
