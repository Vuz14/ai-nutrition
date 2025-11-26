from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import get_db, User, AdviceHistory
from schemas import AdviceRequest, AdviceResponse, AdviceUpdateRequest
from security import get_current_user
from utils.nutrition_advisor import generate_nutrition_advice
from utils.bmi_calculator import calculate_bmi_metrics
from datetime import datetime

router = APIRouter()

def get_current_user_from_db(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    """Get current user from database with current session"""
    user = db.query(User).filter(User.id == user_id).first()
    if user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return user

@router.post("/advice", response_model=AdviceResponse)
async def get_advice(request: AdviceRequest, current_user: User = Depends(get_current_user_from_db), db: Session = Depends(get_db)):
    """Generate comprehensive nutrition advice from LLM"""
    bmi, category, bmr, tdee = calculate_bmi_metrics(
        age=request.age,
        gender=request.gender,
        height=request.height,
        weight=request.weight,
        activity_level=request.activity_level
    )
    
    advice_data = generate_nutrition_advice(
        age=request.age,
        gender=request.gender,
        height=request.height,
        weight=request.weight,
        bmi=bmi,
        category=category,
        activity_level=request.activity_level,
        goal=request.goal
    )
    
    # Save to history with all new fields
    advice_record = AdviceHistory(
        user_id=current_user.id,
        age=request.age,
        gender=request.gender,
        height=request.height,
        weight=request.weight,
        bmi=bmi,
        category=category,
        activity_level=request.activity_level,
        goal=request.goal,
        advice_text=advice_data["health_analysis"],
        meal_plan=advice_data["meal_plan"],
        workout_plan=advice_data["workout_plan"],
        health_analysis=advice_data["health_analysis"],
        recommended_calories=advice_data["recommended_calories"],
        is_edited=False
    )
    db.add(advice_record)
    db.commit()
    db.refresh(advice_record)
    
    return {
        "id": advice_record.id,
        "advice_text": advice_record.advice_text,
        "meal_plan": advice_record.meal_plan,
        "workout_plan": advice_record.workout_plan,
        "health_analysis": advice_record.health_analysis,
        "recommended_calories": advice_record.recommended_calories,
        "is_edited": advice_record.is_edited,
        "created_at": advice_record.created_at,
        "edited_at": advice_record.edited_at
    }

@router.put("/advice/{advice_id}", response_model=AdviceResponse)
async def update_advice(advice_id: int, request: AdviceUpdateRequest, current_user: User = Depends(get_current_user_from_db), db: Session = Depends(get_db)):
    """Update nutrition advice after user edits"""
    advice_record = db.query(AdviceHistory).filter(
        AdviceHistory.id == advice_id,
        AdviceHistory.user_id == current_user.id
    ).first()
    
    if not advice_record:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Advice not found")
    
    if request.advice_text is not None:
        advice_record.advice_text = request.advice_text
    if request.meal_plan is not None:
        advice_record.meal_plan = request.meal_plan
    if request.workout_plan is not None:
        advice_record.workout_plan = request.workout_plan
    if request.health_analysis is not None:
        advice_record.health_analysis = request.health_analysis
    if request.recommended_calories is not None:
        advice_record.recommended_calories = request.recommended_calories
    
    advice_record.is_edited = True
    advice_record.edited_at = datetime.utcnow()
    
    db.commit()
    db.refresh(advice_record)
    
    return {
        "id": advice_record.id,
        "advice_text": advice_record.advice_text,
        "meal_plan": advice_record.meal_plan,
        "workout_plan": advice_record.workout_plan,
        "health_analysis": advice_record.health_analysis,
        "recommended_calories": advice_record.recommended_calories,
        "is_edited": advice_record.is_edited,
        "created_at": advice_record.created_at,
        "edited_at": advice_record.edited_at
    }

@router.delete("/advice/{advice_id}")
async def delete_advice(advice_id: int, current_user: User = Depends(get_current_user_from_db), db: Session = Depends(get_db)):
    """Delete nutrition advice from history"""
    advice_record = db.query(AdviceHistory).filter(
        AdviceHistory.id == advice_id,
        AdviceHistory.user_id == current_user.id
    ).first()
    
    if not advice_record:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Advice not found")
    
    db.delete(advice_record)
    db.commit()
    return {"message": "Advice deleted successfully"}

@router.get("/advice/history", response_model=list[AdviceResponse])
async def get_advice_history(current_user: User = Depends(get_current_user_from_db), db: Session = Depends(get_db)):
    """Get user's advice history"""
    history = db.query(AdviceHistory).filter(AdviceHistory.user_id == current_user.id).order_by(AdviceHistory.created_at.desc()).all()
    return [{
        "id": record.id,
        "advice_text": record.advice_text,
        "meal_plan": record.meal_plan,
        "workout_plan": record.workout_plan,
        "health_analysis": record.health_analysis,
        "recommended_calories": record.recommended_calories,
        "is_edited": record.is_edited,
        "created_at": record.created_at,
        "edited_at": record.edited_at
    } for record in history]
