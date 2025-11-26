"""
Test endpoints using Python requests library
"""

import requests
import json
from pathlib import Path

BASE_URL = "http://localhost:5000/api"

def test_health_check():
    """Test health check endpoint"""
    response = requests.get(f"{BASE_URL}/health")
    print("Health Check:", response.json())

def test_bmi_calculation():
    """Test BMI calculation endpoint"""
    payload = {
        "weight": 70,
        "height": 170,
        "age": 30,
        "gender": "male",
        "activity_level": "moderate",
        "goal": "maintain"
    }
    response = requests.post(f"{BASE_URL}/bmi/calculate", json=payload)
    print("\nBMI Calculation:", json.dumps(response.json(), indent=2))

def test_nutrition_recommendation():
    """Test nutrition recommendation endpoint"""
    payload = {
        "weight": 70,
        "height": 170,
        "age": 30,
        "gender": "male",
        "activity_level": "moderate",
        "goal": "lose_weight"
    }
    response = requests.post(f"{BASE_URL}/nutrition/recommend", json=payload)
    print("\nNutrition Recommendation:", json.dumps(response.json(), indent=2))

def test_llm_advice():
    """Test LLM personalized advice endpoint"""
    payload = {
        "age": 30,
        "gender": "male",
        "height": 170,
        "weight": 70,
        "activity_level": "moderate",
        "goal": "build_muscle",
        "medical_conditions": [],
        "allergies": [],
        "preferences": ["protein_rich"]
    }
    response = requests.post(f"{BASE_URL}/llm/generate_advice", json=payload)
    print("\nLLM Advice:", json.dumps(response.json(), indent=2))

def test_food_detection():
    """Test food detection endpoint with sample image"""
    image_path = Path("sample_food.jpg")
    
    if not image_path.exists():
        print("\nFood Detection: Skipped (no sample image)")
        return
    
    with open(image_path, 'rb') as f:
        files = {'image': f}
        response = requests.post(f"{BASE_URL}/vision/detect_food", files=files)
        print("\nFood Detection:", json.dumps(response.json(), indent=2))

if __name__ == "__main__":
    print("Testing Health Analysis Backend Endpoints\n")
    print("=" * 50)
    
    try:
        test_health_check()
        test_bmi_calculation()
        test_nutrition_recommendation()
        test_llm_advice()
        test_food_detection()
    except requests.exceptions.ConnectionError:
        print("Error: Cannot connect to backend. Make sure it's running on http://localhost:5000")
    except Exception as e:
        print(f"Error: {e}")
