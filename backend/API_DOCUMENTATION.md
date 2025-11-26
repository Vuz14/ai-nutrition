# Health Analysis Backend API Documentation

## Overview
Backend REST API for health analysis application built with Flask, integrating Google Gemini AI for intelligent food analysis and personalized health recommendations.

## Base URL
\`\`\`
http://localhost:5000/api
\`\`\`

## Endpoints

### 1. Health Check
\`\`\`
GET /health
\`\`\`

**Description:** Check if backend is running

**Response:**
\`\`\`json
{
  "status": "healthy",
  "message": "Backend is running"
}
\`\`\`

---

### 2. BMI Calculation
\`\`\`
POST /bmi/calculate
\`\`\`

**Description:** Calculate BMI, health status, TDEE, and macronutrient recommendations

**Request Body:**
\`\`\`json
{
  "weight": 70,          // kg (required)
  "height": 170,         // cm (required)
  "age": 30,             // years (optional)
  "gender": "male",      // male/female (optional)
  "activity_level": "moderate",  // (optional)
  "goal": "maintain"     // lose_weight, gain_weight, build_muscle, maintain (optional)
}
\`\`\`

**Response:**
\`\`\`json
{
  "bmi": 24.22,
  "category": "normal",
  "weight": 70,
  "height": 170,
  "age": 30,
  "gender": "male",
  "activity_level": "moderate",
  "goal": "maintain",
  "tdee": 2640,
  "macros": {
    "protein": 198,
    "carbs": 297,
    "fat": 73
  }
}
\`\`\`

---

### 3. Nutrition Recommendation
\`\`\`
POST /nutrition/recommend
\`\`\`

**Description:** Get personalized meal plan and exercise recommendations

**Request Body:**
\`\`\`json
{
  "weight": 70,
  "height": 170,
  "age": 30,
  "gender": "male",
  "activity_level": "moderate",
  "goal": "maintain"
}
\`\`\`

**Response:**
\`\`\`json
{
  "daily_calories": 2640,
  "macros": {
    "protein": 198,
    "carbs": 297,
    "fat": 73
  },
  "meal_plan": [
    {
      "time": "breakfast",
      "calories": 660,
      "examples": ["Oatmeal with berries", "Eggs with toast", "Protein pancakes"]
    },
    // ... more meals
  ],
  "exercises": {
    "cardio": "150 min/week moderate intensity",
    "strength": "2-3 days/week",
    "focus": "Overall fitness and health"
  },
  "tips": ["Stay hydrated", "Get 7-9 hours sleep", "Eat protein with every meal"]
}
\`\`\`

---

### 4. Food Detection & Analysis
\`\`\`
POST /vision/detect_food
\`\`\`

**Description:** Analyze food image and return nutritional information using Gemini Vision AI

**Request:**
- **Content-Type:** multipart/form-data
- **Field:** image (file) - JPEG or PNG image

**Response:**
\`\`\`json
{
  "food_name": "Grilled Chicken with Brown Rice",
  "portion": "200g chicken, 150g rice",
  "calories": 450,
  "protein": 35,
  "carbs": 42,
  "fat": 8,
  "micronutrients": ["B6", "Iron", "Magnesium"],
  "confidence": 0.95
}
\`\`\`

---

### 5. LLM Personalized Health Advice
\`\`\`
POST /llm/generate_advice
\`\`\`

**Description:** Generate comprehensive personalized health advice using Gemini LLM

**Request Body:**
\`\`\`json
{
  "age": 30,
  "gender": "male",
  "height": 170,
  "weight": 70,
  "activity_level": "moderate",
  "goal": "build_muscle",
  "medical_conditions": [],
  "allergies": [],
  "preferences": ["vegetarian", "gluten-free"]
}
\`\`\`

**Response:**
\`\`\`json
{
  "executive_summary": "Based on your profile, focus on progressive strength training with adequate protein intake...",
  "daily_plan": {
    "target_calories": 2900,
    "macros": {
      "protein_grams": 218,
      "carbs_grams": 326,
      "fat_grams": 81
    }
  },
  "three_day_meal_plan": [
    {
      "day": 1,
      "meals": {
        "breakfast": {"food": "Oatmeal with protein", "calories": 500},
        // ... more meals
      }
    }
  ],
  "exercise_routine": {
    "weekly_plan": "Push/Pull/Legs split",
    "focus_areas": ["Progressive overload", "Compound movements"],
    "duration": "60-90 minutes"
  },
  "health_tips": ["Prioritize sleep", "Progressive overload", "Track macros"],
  "warnings": []
}
\`\`\`

---

## Activity Levels
- `sedentary` - Little or no exercise
- `lightly_active` - 1-3 days/week light exercise
- `moderate` - 3-5 days/week moderate exercise
- `very_active` - 6-7 days/week intense exercise
- `extremely_active` - Physical job or training twice per day

## Health Goals
- `lose_weight` - Create calorie deficit, high protein
- `maintain` - Maintain current weight
- `gain_weight` - Create calorie surplus
- `build_muscle` - Focus on strength training with surplus

## Error Responses

### 400 Bad Request
\`\`\`json
{
  "error": "Weight and height are required"
}
\`\`\`

### 500 Internal Server Error
\`\`\`json
{
  "error": "Internal server error"
}
\`\`\`

## Testing

### Using cURL
\`\`\`bash
# Health check
curl -X GET http://localhost:5000/api/health

# BMI calculation
curl -X POST http://localhost:5000/api/bmi/calculate \
  -H "Content-Type: application/json" \
  -d '{"weight": 70, "height": 170}'

# Food detection
curl -X POST http://localhost:5000/api/vision/detect_food \
  -F "image=@food.jpg"
\`\`\`

### Using Python Requests
\`\`\`python
import requests

# BMI calculation
response = requests.post('http://localhost:5000/api/bmi/calculate', json={
    'weight': 70,
    'height': 170,
    'age': 30,
    'gender': 'male'
})
print(response.json())
\`\`\`

### Using Test Script
\`\`\`bash
chmod +x backend/test_endpoints.sh
./backend/test_endpoints.sh
\`\`\`

Or with Python:
\`\`\`bash
python backend/test_endpoints.py
\`\`\`

## Requirements

- Python 3.8+
- Flask 3.1.2
- google-generativeai 0.8.5
- Pillow 12.0.0
- python-dotenv 1.2.1
- flask-cors 6.0.1
- pyodbc 5.1.0 (for SQL Server)

## Setup

1. Install dependencies:
\`\`\`bash
pip install -r requirements.txt
\`\`\`

2. Set environment variables:
\`\`\`bash
export GEMINI_API_KEY=your_api_key_here
\`\`\`

3. Run backend:
\`\`\`bash
python main.py
\`\`\`

Backend will start on `http://localhost:5000`

## Notes
- All endpoints return JSON responses
- Use `Content-Type: application/json` for JSON payloads
- Use `multipart/form-data` for file uploads
- Image files must be JPEG or PNG format
- All distances in centimeters, weights in kilograms
