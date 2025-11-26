from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import get_db, User
from schemas import UserResponse, UserUpdate
from security import get_current_user

router = APIRouter()

def get_current_user_from_db(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    """Get current user from database with current session"""
    user = db.query(User).filter(User.id == user_id).first()
    if user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return user

@router.get("/me", response_model=UserResponse)
async def get_profile(current_user: User = Depends(get_current_user_from_db)):
    """Get current user profile"""
    return UserResponse.from_orm(current_user)

@router.put("/me", response_model=UserResponse)
async def update_profile(user_update: UserUpdate, current_user: User = Depends(get_current_user_from_db), db: Session = Depends(get_db)):
    """Update user profile"""
    if user_update.email:
        current_user.email = user_update.email
    if user_update.full_name:
        current_user.full_name = user_update.full_name
    if user_update.gender:
        current_user.gender = user_update.gender
    if user_update.age:
        current_user.age = user_update.age
    if user_update.height:
        current_user.height = user_update.height
    if user_update.weight:
        current_user.weight = user_update.weight
    if user_update.activity_level:
        current_user.activity_level = user_update.activity_level
    if user_update.goal:
        current_user.goal = user_update.goal
    if user_update.avatar_url:
        current_user.avatar_url = user_update.avatar_url
    
    db.commit()
    db.refresh(current_user)
    return UserResponse.from_orm(current_user)

@router.get("/", response_model=list[UserResponse])
async def get_all_users(db: Session = Depends(get_db)):
    """Get all users (admin only - should add auth check)"""
    users = db.query(User).all()
    return [UserResponse.from_orm(user) for user in users]
