from fastapi import APIRouter, Depends, HTTPException, status, File, UploadFile
from sqlalchemy.orm import Session
from database import get_db, User, FoodHistory, DailyMeal
from schemas import FoodAnalysisResponse, DailyMealCreate, DailyMealUpdate, DailyMealResponse
from security import get_current_user
from utils.food_analyzer import analyze_food_image
from datetime import datetime, timedelta

router = APIRouter()

def get_current_user_from_db(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    """Get current user from database with current session"""
    user = db.query(User).filter(User.id == user_id).first()
    if user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return user

@router.post("/analyze", response_model=FoodAnalysisResponse)
async def analyze_food(file: UploadFile = File(...), current_user: User = Depends(get_current_user_from_db), db: Session = Depends(get_db)):
    """Analyze food image and return calorie estimation"""
    # Read image file
    contents = await file.read()
    
    # Analyze image
    food_name, calories = analyze_food_image(contents)
    
    # Save to history
    food_record = FoodHistory(
        user_id=current_user.id,
        image_url=file.filename,
        food_name=food_name,
        calories=calories
    )
    db.add(food_record)
    db.commit()
    
    return {"food_name": food_name, "calories": calories}

@router.get("/history", response_model=list[FoodAnalysisResponse])
async def get_food_history(current_user: User = Depends(get_current_user_from_db), db: Session = Depends(get_db)):
    """Get user's food analysis history"""
    history = db.query(FoodHistory).filter(FoodHistory.user_id == current_user.id).order_by(FoodHistory.created_at.desc()).all()
    return [{"food_name": record.food_name, "calories": record.calories} for record in history]

@router.post("/daily-meals", response_model=DailyMealResponse)
async def add_daily_meal(meal: DailyMealCreate, current_user: User = Depends(get_current_user_from_db), db: Session = Depends(get_db)):
    """Add a meal to today's daily meal plan"""
    today = datetime.utcnow().strftime("%Y-%m-%d")
    
    daily_meal = DailyMeal(
        user_id=current_user.id,
        date=today,
        food_name=meal.food_name,
        calories=meal.calories,
        protein=meal.protein,
        carbs=meal.carbs,
        fat=meal.fat,
        quantity=meal.quantity,
        unit=meal.unit
    )
    db.add(daily_meal)
    db.commit()
    db.refresh(daily_meal)
    return daily_meal

@router.get("/daily-meals", response_model=list[DailyMealResponse])
async def get_daily_meals(date: str = None, current_user: User = Depends(get_current_user_from_db), db: Session = Depends(get_db)):
    """Get daily meals for a specific date (default: today)"""
    if not date:
        date = datetime.utcnow().strftime("%Y-%m-%d")
    
    meals = db.query(DailyMeal).filter(
        DailyMeal.user_id == current_user.id,
        DailyMeal.date == date
    ).order_by(DailyMeal.created_at.desc()).all()
    
    return meals

@router.put("/daily-meals/{meal_id}", response_model=DailyMealResponse)
async def update_daily_meal(meal_id: int, updates: DailyMealUpdate, current_user: User = Depends(get_current_user_from_db), db: Session = Depends(get_db)):
    """Update a daily meal"""
    meal = db.query(DailyMeal).filter(
        DailyMeal.id == meal_id,
        DailyMeal.user_id == current_user.id
    ).first()
    
    if not meal:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Meal not found")
    
    if updates.food_name:
        meal.food_name = updates.food_name
    if updates.calories is not None:
        meal.calories = updates.calories
    if updates.protein is not None:
        meal.protein = updates.protein
    if updates.carbs is not None:
        meal.carbs = updates.carbs
    if updates.fat is not None:
        meal.fat = updates.fat
    if updates.quantity is not None:
        meal.quantity = updates.quantity
    if updates.unit:
        meal.unit = updates.unit
    
    meal.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(meal)
    return meal

@router.delete("/daily-meals/{meal_id}")
async def delete_daily_meal(meal_id: int, current_user: User = Depends(get_current_user_from_db), db: Session = Depends(get_db)):
    """Delete a daily meal"""
    meal = db.query(DailyMeal).filter(
        DailyMeal.id == meal_id,
        DailyMeal.user_id == current_user.id
    ).first()
    
    if not meal:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Meal not found")
    
    db.delete(meal)
    db.commit()
    return {"message": "Meal deleted successfully"}
