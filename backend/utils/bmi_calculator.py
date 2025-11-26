def calculate_bmi(height_cm: float, weight_kg: float) -> float:
    """
    Calculate BMI from height (cm) and weight (kg)
    
    Args:
        height_cm: Height in centimeters
        weight_kg: Weight in kilograms
    
    Returns:
        BMI value rounded to 2 decimals
    """
    height_m = height_cm / 100
    bmi = weight_kg / (height_m ** 2)
    return round(bmi, 2)


def classify_bmi(bmi: float) -> str:
    """
    Classify BMI into categories
    
    Args:
        bmi: BMI value
    
    Returns:
        BMI classification string
    """
    if bmi < 18.5:
        return "Underweight"
    elif bmi < 25:
        return "Normal"
    elif bmi < 30:
        return "Overweight"
    else:
        return "Obese"


def calculate_bmi_metrics(age: int, gender: str, height: float, weight: float, activity_level: str):
    """
    Calculate BMI, BMR, and TDEE with classification
    
    Args:
        age: User age in years
        gender: User gender (male/female)
        height: Height in centimeters
        weight: Weight in kilograms
        activity_level: Activity level (sedentary/light/moderate/active/veryActive)
    
    Returns:
        Tuple of (bmi, category, bmr, tdee)
    """
    bmi = calculate_bmi(height, weight)
    
    category = classify_bmi(bmi)
    
    # BMR Calculation (Mifflin-St Jeor formula)
    if gender.lower() == "male":
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5
    else:
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161
    
    # TDEE Calculation based on activity level
    activity_multipliers = {
        "sedentary": 1.2,
        "light": 1.375,
        "moderate": 1.55,
        "active": 1.725,
        "veryActive": 1.9
    }
    
    multiplier = activity_multipliers.get(activity_level, 1.2)
    tdee = bmr * multiplier
    
    return round(bmi, 1), category, round(bmr, 1), round(tdee, 1)
