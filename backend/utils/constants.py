"""
Constants and configuration values
"""

# BMI Categories
BMI_CATEGORIES = {
    "underweight": (0, 18.5),
    "normal": (18.5, 25),
    "overweight": (25, 30),
    "obese": (30, float("inf")),
}

# Activity Multipliers for TDEE calculation
ACTIVITY_MULTIPLIERS = {
    "sedentary": 1.2,
    "lightly_active": 1.375,
    "moderate": 1.55,
    "very_active": 1.725,
    "extremely_active": 1.9,
}

# Macro ratios for different goals
MACRO_RATIOS = {
    "lose_weight": {"protein": 0.35, "carbs": 0.40, "fat": 0.25},
    "maintain": {"protein": 0.30, "carbs": 0.45, "fat": 0.25},
    "gain_weight": {"protein": 0.25, "carbs": 0.50, "fat": 0.25},
    "build_muscle": {"protein": 0.35, "carbs": 0.45, "fat": 0.20},
}

# Default values
DEFAULT_AGE = 30
DEFAULT_WEIGHT = 70  # kg
DEFAULT_HEIGHT = 170  # cm
DEFAULT_GENDER = "male"
DEFAULT_ACTIVITY = "moderate"

# API Response codes
SUCCESS = 200
BAD_REQUEST = 400
INTERNAL_ERROR = 500
