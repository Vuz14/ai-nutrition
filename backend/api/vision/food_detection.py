"""
Food detection and analysis API endpoint using Google Gemini Vision
"""

from flask import Blueprint, request, jsonify
import google.generativeai as genai
from PIL import Image
import base64
from io import BytesIO
import json
import re
import logging
from typing import Dict, Any
from backend.utils.preprocess import (
    resize_image,
    image_to_base64,
    validate_image,
)

logger = logging.getLogger(__name__)

vision_bp = Blueprint("vision", __name__, url_prefix="/api/vision")


@vision_bp.route("/detect_food", methods=["POST"])
def detect_food() -> tuple:
    """
    Analyze food image and return nutritional information

    Request:
        - file: Image file (JPEG, PNG)

    Returns:
        JSON with food name, portion, calories, macros, micronutrients
    """
    try:
        if "image" not in request.files:
            return (
                jsonify({"error": "No image file provided"}),
                400,
            )

        image_file = request.files["image"]

        # Validate image
        if not validate_image(image_file):
            return (
                jsonify({"error": "Invalid image format"}),
                400,
            )

        # Reset file pointer
        image_file.seek(0)

        # Resize image
        img = resize_image(image_file)

        # Convert to base64
        img_base64 = image_to_base64(img)

        # Call Gemini Vision API
        model = genai.GenerativeModel("gemini-1.5-flash")

        prompt = """Analyze this food image and provide in JSON format:
{
    "food_name": "name of the food",
    "portion": "estimated portion size (e.g., 100g, 1 serving)",
    "calories": estimated_calorie_number,
    "protein": protein_in_grams,
    "carbs": carbs_in_grams,
    "fat": fat_in_grams,
    "micronutrients": ["vitamin A", "iron", "calcium"],
    "confidence": 0.95
}

Be as accurate as possible in the estimation."""

        response = model.generate_content(
            [
                prompt,
                {
                    "mime_type": "image/jpeg",
                    "data": img_base64,
                },
            ]
        )

        # Parse response and extract JSON
        response_text = response.text
        json_match = re.search(r"\{.*\}", response_text, re.DOTALL)

        if json_match:
            result = json.loads(json_match.group())
        else:
            result = {
                "food_name": "Unknown",
                "portion": "Unknown",
                "calories": 0,
                "protein": 0,
                "carbs": 0,
                "fat": 0,
                "micronutrients": [],
                "confidence": 0,
            }

        return jsonify(result), 200

    except json.JSONDecodeError as e:
        logger.error(f"JSON parsing error: {str(e)}")
        return (
            jsonify({"error": "Failed to parse AI response"}),
            500,
        )
    except Exception as e:
        logger.error(f"Food detection error: {str(e)}")
        return (
            jsonify({"error": "Internal server error"}),
            500,
        )
