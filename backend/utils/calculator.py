"""
Calculation utilities for BMI, TDEE, macros
"""

from typing import Dict
from backend.utils.constants import ACTIVITY_MULTIPLIERS, MACRO_RATIOS, BMI_CATEGORIES


def calculate_bmi(weight: float, height: float) -> float:
    """
    Calculate Body Mass Index

    Args:
        weight: Weight in kg
        height: Height in cm

    Returns:
        BMI value
    """
    height_m = height / 100
    return weight / (height_m ** 2)


def get_bmi_category(bmi: float) -> str:
    """
    Get BMI category based on value

    Args:
        bmi: BMI value

    Returns:
        Category name
    """
    for category, (min_val, max_val) in BMI_CATEGORIES.items():
        if min_val <= bmi < max_val:
            return category
    return "obese"


def calculate_tdee(
    weight: float, height: float, age: int, gender: str, activity_level: str
) -> float:
    """
    Calculate Total Daily Energy Expenditure using Mifflin-St Jeor formula

    Args:
        weight: Weight in kg
        height: Height in cm
        age: Age in years
        gender: Gender (male/female)
        activity_level: Activity level (sedentary, lightly_active, moderate, very_active, extremely_active)

    Returns:
        TDEE in calories
    """
    # Calculate BMR (Basal Metabolic Rate)
    if gender.lower() == "male":
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5
    else:
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161

    # Apply activity multiplier
    activity_multiplier = ACTIVITY_MULTIPLIERS.get(activity_level, 1.55)
    tdee = bmr * activity_multiplier

    return tdee


def calculate_macros(
    tdee: float, goal: str
) -> Dict[str, float]:
    """
    Calculate daily macronutrient targets

    Args:
        tdee: Total daily energy expenditure
        goal: Health goal (lose_weight, maintain, gain_weight, build_muscle)

    Returns:
        Dictionary with protein, carbs, fat in grams
    """
    ratios = MACRO_RATIOS.get(goal, MACRO_RATIOS["maintain"])

    protein_calories = tdee * ratios["protein"]
    carbs_calories = tdee * ratios["carbs"]
    fat_calories = tdee * ratios["fat"]

    return {
        "protein": round(protein_calories / 4, 1),  # 4 cal per gram
        "carbs": round(carbs_calories / 4, 1),  # 4 cal per gram
        "fat": round(fat_calories / 9, 1),  # 9 cal per gram
    }


def adjust_calories(current_tdee: float, goal: str, adjustment_rate: float = 500) -> float:
    """
    Adjust calorie intake based on goal

    Args:
        current_tdee: Current TDEE
        goal: Health goal
        adjustment_rate: Calorie adjustment per day

    Returns:
        Adjusted calorie target
    """
    if goal == "lose_weight":
        return current_tdee - adjustment_rate
    elif goal == "gain_weight":
        return current_tdee + adjustment_rate
    else:
        return current_tdee
