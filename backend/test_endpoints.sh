#!/bin/bash

# Test endpoints using curl

BASE_URL="http://localhost:5000/api"

echo "Testing Health Analysis Backend Endpoints"
echo "=========================================="

# Test health check
echo -e "\n1. Health Check:"
curl -X GET "$BASE_URL/health" | json_pp

# Test BMI calculation
echo -e "\n2. BMI Calculation:"
curl -X POST "$BASE_URL/bmi/calculate" \
  -H "Content-Type: application/json" \
  -d '{
    "weight": 70,
    "height": 170,
    "age": 30,
    "gender": "male",
    "activity_level": "moderate",
    "goal": "maintain"
  }' | json_pp

# Test nutrition recommendation
echo -e "\n3. Nutrition Recommendation:"
curl -X POST "$BASE_URL/nutrition/recommend" \
  -H "Content-Type: application/json" \
  -d '{
    "weight": 70,
    "height": 170,
    "age": 30,
    "gender": "male",
    "activity_level": "moderate",
    "goal": "lose_weight"
  }' | json_pp

# Test LLM advice
echo -e "\n4. LLM Personalized Advice:"
curl -X POST "$BASE_URL/llm/generate_advice" \
  -H "Content-Type: application/json" \
  -d '{
    "age": 30,
    "gender": "male",
    "height": 170,
    "weight": 70,
    "activity_level": "moderate",
    "goal": "build_muscle",
    "medical_conditions": [],
    "allergies": [],
    "preferences": ["protein_rich"]
  }' | json_pp

# Test food detection (requires image file)
echo -e "\n5. Food Detection (requires sample_food.jpg):"
if [ -f "sample_food.jpg" ]; then
  curl -X POST "$BASE_URL/vision/detect_food" \
    -F "image=@sample_food.jpg" | json_pp
else
  echo "Skipped: No sample_food.jpg found"
fi

echo -e "\n=========================================="
echo "Testing completed!"
