from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import get_db, User, BMIHistory
from schemas import BMICalculateRequest, BMIResponse, BMIHistoryResponse
from security import get_current_user
from utils.bmi_calculator import calculate_bmi_metrics

router = APIRouter()

# Helper to get fresh user from current session
def get_current_user_from_db(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    """Get current user from database with current session"""
    user = db.query(User).filter(User.id == user_id).first()
    if user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return user

@router.post("/calculate", response_model=BMIResponse)
async def calculate_bmi(request: BMICalculateRequest, current_user: User = Depends(get_current_user_from_db), db: Session = Depends(get_db)):
    """Calculate BMI and store in history"""
    # Calculate metrics
    bmi, category, bmr, tdee = calculate_bmi_metrics(
        age=request.age,
        gender=request.gender,
        height=request.height,
        weight=request.weight,
        activity_level=request.activity_level
    )
    
    # Save to history
    history = BMIHistory(
        user_id=current_user.id,
        bmi=bmi,
        category=category,
        bmr=bmr,
        tdee=tdee
    )
    db.add(history)
    db.commit()
    
    return {"bmi": bmi, "category": category, "bmr": bmr, "tdee": tdee}

@router.get("/history", response_model=list[BMIHistoryResponse])
async def get_bmi_history(current_user: User = Depends(get_current_user_from_db), db: Session = Depends(get_db)):
    """Get user's BMI history"""
    history = db.query(BMIHistory).filter(BMIHistory.user_id == current_user.id).order_by(BMIHistory.created_at.desc()).all()
    return [BMIHistoryResponse.from_orm(record) for record in history]

@router.get("/history/latest", response_model=BMIHistoryResponse)
async def get_latest_bmi(current_user: User = Depends(get_current_user_from_db), db: Session = Depends(get_db)):
    """Get latest BMI record"""
    history = db.query(BMIHistory).filter(BMIHistory.user_id == current_user.id).order_by(BMIHistory.created_at.desc()).first()
    if not history:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No BMI history found")
    return BMIHistoryResponse.from_orm(history)
