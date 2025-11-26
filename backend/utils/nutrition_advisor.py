import os
from dotenv import load_dotenv
from utils.bmi_calculator import classify_bmi

load_dotenv()


def generate_nutrition_advice(
    age: int,
    gender: str,
    height: float,
    weight: float,
    bmi: float,
    category: str,
    activity_level: str,
    goal: str
) -> dict:
    """
    Generate comprehensive nutrition advice using Gemini LLM
    
    Args:
        age: User age
        gender: User gender
        height: Height in cm
        weight: Weight in kg
        bmi: Calculated BMI value
        category: BMI classification
        activity_level: Activity level
        goal: Health goal (lose/maintain/gain)
    
    Returns:
        Dictionary with health_analysis, meal_plan, workout_plan, recommended_calories
    """
    try:
        import google.generativeai as genai
        api_key = os.getenv("GEMINI_API_KEY")
        
        if not api_key:
            return {
                "health_analysis": "Nutrition service not configured",
                "meal_plan": None,
                "workout_plan": None,
                "recommended_calories": 0
            }
        
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel('gemini-2.0-flash')
        
        prompt = f"""
You are a professional nutritionist and fitness coach. Based on the following health profile, provide a comprehensive personalized health and nutrition plan.

=== USER HEALTH PROFILE ===
Age: {age} years
Gender: {gender}
Height: {height} cm
Weight: {weight} kg
BMI: {bmi} ({category})
Activity Level: {activity_level}
Goal: {goal}

=== REQUIREMENTS ===
Please provide EXACTLY in this format (use clear section headers):

HEALTH ANALYSIS:
[Provide a detailed health analysis of the user's BMI category, current fitness status, and health considerations based on their profile]

RECOMMENDED DAILY CALORIES:
[Calculate and provide the exact recommended daily calorie intake based on their BMR, activity level, and goal]

MEAL PLAN:
[Create a detailed 1-day meal plan with breakfast, lunch, dinner, and 2 snacks. Include approximate calories for each meal. Make it practical and achievable.]

WORKOUT PLAN:
[Create a detailed workout plan for the week with:
- Types of exercises
- Duration for each session
- Specific recommendations for their goal
- Rest days
- Progressive difficulty if applicable]

IMPROVEMENT ADVICE:
[Provide 3-5 specific, actionable tips for achieving their goal]

=== OUTPUT FORMAT ===
Make sure each section is clearly separated and starts with the header exactly as shown above.
"""
        
        response = model.generate_content(prompt)
        response_text = response.text
        
        sections = parse_gemini_response(response_text)
        
        return sections
        
    except Exception as e:
        print(f"[v0] Gemini API Error: {str(e)}")
        return {
            "health_analysis": f"Error generating advice: {str(e)}",
            "meal_plan": None,
            "workout_plan": None,
            "recommended_calories": 0
        }


def parse_gemini_response(response_text: str) -> dict:
    """
    Parse Gemini response into structured sections
    
    Args:
        response_text: Raw response from Gemini API
    
    Returns:
        Dictionary with parsed sections
    """
    result = {
        "health_analysis": "",
        "meal_plan": "",
        "workout_plan": "",
        "recommended_calories": 0
    }
    
    text = response_text.upper()
    
    # Extract health analysis
    if "HEALTH ANALYSIS:" in text:
        start = response_text.upper().find("HEALTH ANALYSIS:") + len("HEALTH ANALYSIS:")
        end = response_text.upper().find("RECOMMENDED DAILY CALORIES:")
        if end == -1:
            end = response_text.upper().find("MEAL PLAN:")
        result["health_analysis"] = response_text[start:end].strip() if end != -1 else response_text[start:].strip()
    
    # Extract recommended calories
    if "RECOMMENDED DAILY CALORIES:" in text:
        start = response_text.upper().find("RECOMMENDED DAILY CALORIES:") + len("RECOMMENDED DAILY CALORIES:")
        end = response_text.upper().find("MEAL PLAN:")
        if end == -1:
            end = response_text.upper().find("WORKOUT PLAN:")
        calories_text = response_text[start:end].strip() if end != -1 else response_text[start:].strip()
        
        # Extract numeric value from calories section
        import re
        calories_match = re.search(r'\d+', calories_text)
        if calories_match:
            result["recommended_calories"] = float(calories_match.group())
    
    # Extract meal plan
    if "MEAL PLAN:" in text:
        start = response_text.upper().find("MEAL PLAN:") + len("MEAL PLAN:")
        end = response_text.upper().find("WORKOUT PLAN:")
        if end == -1:
            end = response_text.upper().find("IMPROVEMENT ADVICE:")
        result["meal_plan"] = response_text[start:end].strip() if end != -1 else response_text[start:].strip()
    
    # Extract workout plan
    if "WORKOUT PLAN:" in text:
        start = response_text.upper().find("WORKOUT PLAN:") + len("WORKOUT PLAN:")
        end = response_text.upper().find("IMPROVEMENT ADVICE:")
        result["workout_plan"] = response_text[start:end].strip() if end != -1 else response_text[start:].strip()
    
    return result
