def analyze_food_image(image_contents: bytes) -> tuple:
    """Analyze food image and return food name and calories estimation"""
    try:
        import google.generativeai as genai
        import os
        from dotenv import load_dotenv
        
        load_dotenv()
        
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            return ("Food analysis not implemented", 0)
        
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel('gemini-2.0-flash')
        
        # Convert bytes to Image
        from PIL import Image
        from io import BytesIO
        image = Image.open(BytesIO(image_contents))
        
        response = model.generate_content([
            "Analyze this food image and provide:\n1. Food name\n2. Estimated calories\nFormat: Food: [name]\nCalories: [number]",
            image
        ])
        
        # Parse response
        text = response.text
        lines = text.split('\n')
        food_name = "Unknown Food"
        calories = 0
        
        for line in lines:
            line_lower = line.lower()
            if 'calor' in line_lower:
                # Extract calories number
                import re
                match = re.search(r'(\d+)', line)
                if match:
                    calories = int(match.group(1))
            if 'food:' in line_lower:
                food_name = line.split(':')[-1].strip()
        
        return (food_name if food_name != "Unknown Food" else "Analyzed Food", max(calories, 100))
    except Exception as e:
        print(f"[v0] Food analysis error: {str(e)}")
        return ("Food analysis not available", 0)
