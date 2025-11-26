from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from database import get_db, User, BMIHistory, AdviceHistory, Notification
from schemas import UserResponse
from security import get_current_user, hash_password
from datetime import datetime, timedelta
from pydantic import BaseModel
from sqlalchemy import func, desc, cast, Date

router = APIRouter()

# ================= Helper =================
def get_current_user_from_db(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return user

# ================== USERS ==================
@router.get("/users")
async def get_all_users(
    search: str = Query(None),
    skip: int = Query(0, ge=0),
    limit: int = Query(1000, ge=1, le=1000),
    db: Session = Depends(get_db)
):
    query = db.query(User)
    if search:
        query = query.filter(
            (User.email.ilike(f"%{search}%")) |
            (User.full_name.ilike(f"%{search}%"))
        )
    total = query.count()
    users = query.order_by(User.id).offset(skip).limit(limit).all()

    return {
        "data": [
            {
                "id": user.id,
                "email": user.email,
                "full_name": user.full_name,
                "gender": user.gender,
                "age": user.age,
                "height": user.height,
                "weight": user.weight,
                "activity_level": user.activity_level,
                "goal": user.goal,
                "avatar_url": user.avatar_url,
                "created_at": user.created_at,
                "updated_at": user.updated_at
            } for user in users
        ],
        "total": total,
        "skip": skip,
        "limit": limit
    }

@router.get("/users/{user_id}")
async def get_user_details(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    latest_bmi = db.query(BMIHistory).filter(BMIHistory.user_id == user_id)\
        .order_by(desc(BMIHistory.created_at)).first()
    advice_count = db.query(func.count(AdviceHistory.id)).filter(AdviceHistory.user_id == user_id).scalar()

    return {
        "id": user.id,
        "email": user.email,
        "full_name": user.full_name,
        "gender": user.gender,
        "age": user.age,
        "height": user.height,
        "weight": user.weight,
        "activity_level": user.activity_level,
        "goal": user.goal,
        "avatar_url": user.avatar_url,
        "created_at": user.created_at,
        "updated_at": user.updated_at,
        "latest_bmi": {
            "bmi": latest_bmi.bmi,
            "category": latest_bmi.category,
            "bmr": latest_bmi.bmr,
            "tdee": latest_bmi.tdee,
            "recorded_at": latest_bmi.created_at
        } if latest_bmi else None,
        "advice_count": advice_count
    }

class CreateUserRequest(BaseModel):
    email: str
    full_name: str
    password: str
    age: int | None = None
    gender: str | None = None
    height: float | None = None
    weight: float | None = None
    activity_level: str | None = None
    goal: str | None = None

class UpdateUserRequest(BaseModel):
    full_name: str | None = None
    age: int | None = None
    gender: str | None = None
    height: float | None = None
    weight: float | None = None
    activity_level: str | None = None
    goal: str | None = None

@router.post("/users")
async def create_user(data: CreateUserRequest, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == data.email).first():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email already exists")
    new_user = User(
        email=data.email,
        password_hash=hash_password(data.password),
        full_name=data.full_name,
        gender=data.gender,
        age=data.age,
        height=data.height,
        weight=data.weight,
        activity_level=data.activity_level,
        goal=data.goal
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return {"id": new_user.id, "email": new_user.email, "message": "User created successfully"}

@router.put("/users/{user_id}")
async def update_user(user_id: int, data: UpdateUserRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    for field, value in data.dict(exclude_unset=True).items():
        setattr(user, field, value)
    user.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(user)
    return {"id": user.id, "email": user.email, "message": "User updated successfully"}

@router.delete("/users/{user_id}")
async def delete_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    db.delete(user)
    db.commit()
    return {"message": "User deleted successfully"}

# ================== NUTRITION PLANS ==================
from pydantic import BaseModel

# Request model cho update nutrition plan
class NutritionUpdateRequest(BaseModel):
    meal_plan: str | None = None
    workout_plan: str | None = None
    recommended_calories: int | None = None
    is_edited: bool | None = None

# GET list nutrition plans (giữ nguyên code bạn đã có)
@router.get("/nutrition")
async def get_all_nutrition_plans(
    user_id: int = Query(None),
    skip: int = Query(0, ge=0),
    limit: int = Query(1000, ge=1, le=1000),
    db: Session = Depends(get_db)
):
    query = db.query(AdviceHistory).join(User)
    if user_id:
        query = query.filter(AdviceHistory.user_id == user_id)
    total = query.count()
    plans = query.order_by(desc(AdviceHistory.created_at)).offset(skip).limit(limit).all()
    return {
        "data": [
            {
                "id": plan.id,
                "user_id": plan.user_id,
                "user_email": plan.user.email,
                "user_name": plan.user.full_name,
                "bmi": plan.bmi,
                "category": plan.category,
                "activity_level": plan.activity_level,
                "goal": plan.goal,
                "meal_plan": plan.meal_plan,
                "workout_plan": plan.workout_plan,
                "health_analysis": plan.health_analysis,
                "recommended_calories": plan.recommended_calories,
                "is_edited": plan.is_edited,
                "created_at": plan.created_at,
                "edited_at": plan.edited_at
            } for plan in plans
        ],
        "total": total,
        "skip": skip,
        "limit": limit
    }

# GET 1 nutrition plan theo plan_id
@router.get("/nutrition/{plan_id}")
async def get_nutrition_plan(plan_id: int, db: Session = Depends(get_db)):
    plan = db.query(AdviceHistory).filter(AdviceHistory.id == plan_id).first()
    if not plan:
        raise HTTPException(status_code=404, detail="Nutrition plan not found")
    return {
        "id": plan.id,
        "user_id": plan.user_id,
        "user_email": plan.user.email,
        "user_name": plan.user.full_name,
        "bmi": plan.bmi,
        "category": plan.category,
        "activity_level": plan.activity_level,
        "goal": plan.goal,
        "meal_plan": plan.meal_plan,
        "workout_plan": plan.workout_plan,
        "health_analysis": plan.health_analysis,
        "recommended_calories": plan.recommended_calories,
        "is_edited": plan.is_edited,
        "created_at": plan.created_at,
        "edited_at": plan.edited_at
    }

# PUT update nutrition plan
@router.put("/nutrition/{plan_id}")
async def update_nutrition_plan(plan_id: int, data: NutritionUpdateRequest, db: Session = Depends(get_db)):
    plan = db.query(AdviceHistory).filter(AdviceHistory.id == plan_id).first()
    if not plan:
        raise HTTPException(status_code=404, detail="Nutrition plan not found")
    for field, value in data.dict(exclude_unset=True).items():
        setattr(plan, field, value)
    plan.edited_at = datetime.utcnow()
    db.commit()
    db.refresh(plan)
    return {"id": plan.id, "message": "Nutrition plan updated successfully"}

# DELETE nutrition plan
@router.delete("/nutrition/{plan_id}")
async def delete_nutrition_plan(plan_id: int, db: Session = Depends(get_db)):
    plan = db.query(AdviceHistory).filter(AdviceHistory.id == plan_id).first()
    if not plan:
        raise HTTPException(status_code=404, detail="Nutrition plan not found")
    db.delete(plan)
    db.commit()
    return {"message": "Nutrition plan deleted successfully"}


# ================== DASHBOARD ==================
@router.get("/stats")
async def get_dashboard_stats(db: Session = Depends(get_db)):
    """Fetch comprehensive dashboard statistics from SQL Server"""

    # Total users
    total_users = db.query(func.count(User.id)).scalar()

    # New users today (SQL Server compatible)
    today = datetime.utcnow().date()
    new_users_today = db.query(func.count(User.id)).filter(
        cast(User.created_at, Date) == today
    ).scalar()

    # Average BMI
    avg_bmi = db.query(func.avg(BMIHistory.bmi)).scalar() or 0

    # BMI Distribution
    bmi_distribution = db.query(
        BMIHistory.category,
        func.count(BMIHistory.id).label("count")
    ).group_by(BMIHistory.category).all()

    bmi_dist_data = [
        {"name": category or "Unknown", "value": count}
        for category, count in bmi_distribution
    ]

    # Goals distribution
    goals_dist = db.query(
        User.goal,
        func.count(User.id).label("count")
    ).filter(User.goal.isnot(None)).group_by(User.goal).all()

    goals_data = [
        {"name": goal, "value": count}
        for goal, count in goals_dist
    ]

    # Active users this week (users with BMI history in last 7 days)
    week_ago = datetime.utcnow() - timedelta(days=7)
    active_this_week = db.query(func.count(func.distinct(BMIHistory.user_id))).filter(
        BMIHistory.created_at >= week_ago
    ).scalar()

    # New nutrition plans this week
    new_nutrition_plans = db.query(func.count(AdviceHistory.id)).filter(
        AdviceHistory.created_at >= week_ago
    ).scalar()

    return {
        "totalUsers": total_users,
        "activeUsersThisWeek": active_this_week,
        "averageBMI": round(float(avg_bmi), 2) if avg_bmi else 0,
        "newUsersToday": new_users_today,
        "newNutritionPlans": new_nutrition_plans,
        "newWorkoutPlans": 0,
        "bmiDistribution": bmi_dist_data,
        "commonGoals": goals_data
    }

# ================== NOTIFICATIONS ==================
@router.get("/notifications")
async def get_notifications(limit: int = Query(100, ge=1, le=1000), unread_only: bool = Query(False), db: Session = Depends(get_db)):
    query = db.query(Notification).order_by(desc(Notification.created_at))
    if unread_only:
        query = query.filter(Notification.is_read == False)
    notifications = query.limit(limit).all()
    return {
        "data": [
            {
                "id": notif.id,
                "type": notif.type,
                "title": notif.title,
                "message": notif.message,
                "is_read": notif.is_read,
                "created_at": notif.created_at,
                "related_user_id": notif.related_user_id,
                "related_nutrition_id": notif.related_nutrition_id
            } for notif in notifications
        ]
    }

@router.get("/notifications/unread-count")
async def get_unread_notification_count(db: Session = Depends(get_db)):
    count = db.query(func.count(Notification.id)).filter(Notification.is_read == False).scalar()
    return {"count": count or 0}

@router.put("/notifications/{notification_id}/read")
async def mark_notification_as_read(notification_id: int, db: Session = Depends(get_db)):
    notif = db.query(Notification).filter(Notification.id == notification_id).first()
    if not notif:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Notification not found")
    notif.is_read = True
    notif.read_at = datetime.utcnow()
    db.commit()
    return {"message": "Notification marked as read"}

@router.put("/notifications/read-all")
async def mark_all_notifications_as_read(db: Session = Depends(get_db)):
    db.query(Notification).filter(Notification.is_read == False).update({Notification.is_read: True, Notification.read_at: datetime.utcnow()})
    db.commit()
    return {"message": "All notifications marked as read"}
