"""
BMI calculation API endpoint
"""

from flask import Blueprint, request, jsonify
from typing import Dict, Any
from backend.utils.calculator import (
    calculate_bmi,
    get_bmi_category,
    calculate_tdee,
    calculate_macros,
)
import logging

logger = logging.getLogger(__name__)

bmi_bp = Blueprint("bmi", __name__, url_prefix="/api/bmi")


@bmi_bp.route("/calculate", methods=["POST"])
def calculate_bmi_endpoint() -> tuple:
    """
    Calculate BMI and get health status

    Request body:
        {
            "weight": 70,      (kg)
            "height": 170,     (cm)
            "age": 30,
            "gender": "male",
            "activity_level": "moderate",
            "goal": "maintain"
        }

    Returns:
        JSON with BMI, category, TDEE, macros
    """
    try:
        data = request.json

        if not data:
            return (
                jsonify({"error": "No data provided"}),
                400,
            )

        # Extract required fields
        weight = data.get("weight")
        height = data.get("height")

        if not weight or not height:
            return (
                jsonify({"error": "Weight and height are required"}),
                400,
            )

        # Extract optional fields
        age = data.get("age", 30)
        gender = data.get("gender", "male")
        activity_level = data.get("activity_level", "moderate")
        goal = data.get("goal", "maintain")

        # Calculate BMI
        bmi = calculate_bmi(weight, height)
        category = get_bmi_category(bmi)

        # Calculate TDEE
        tdee = calculate_tdee(weight, height, age, gender, activity_level)

        # Calculate macros
        macros = calculate_macros(tdee, goal)

        result: Dict[str, Any] = {
            "bmi": round(bmi, 2),
            "category": category,
            "weight": weight,
            "height": height,
            "age": age,
            "gender": gender,
            "activity_level": activity_level,
            "goal": goal,
            "tdee": round(tdee, 0),
            "macros": macros,
        }

        return jsonify(result), 200

    except Exception as e:
        logger.error(f"BMI calculation error: {str(e)}")
        return (
            jsonify({"error": "Internal server error"}),
            500,
        )
