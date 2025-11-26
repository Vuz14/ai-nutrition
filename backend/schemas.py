from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: str

class UserUpdate(BaseModel):
    email: Optional[str] = None
    full_name: Optional[str] = None
    gender: Optional[str] = None
    age: Optional[int] = None
    height: Optional[float] = None
    weight: Optional[float] = None
    activity_level: Optional[str] = None
    goal: Optional[str] = None
    avatar_url: Optional[str] = None

class UserResponse(BaseModel):
    id: int
    email: str
    full_name: str
    gender: Optional[str]
    age: Optional[int]
    height: Optional[float]
    weight: Optional[float]
    activity_level: Optional[str]
    goal: Optional[str]
    avatar_url: Optional[str]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

class BMICalculateRequest(BaseModel):
    age: int
    gender: str
    height: float
    weight: float
    activity_level: str

class BMIResponse(BaseModel):
    bmi: float
    category: str
    bmr: float
    tdee: float

class BMIHistoryResponse(BaseModel):
    id: int
    bmi: float
    category: str
    bmr: float
    tdee: float
    created_at: datetime

    class Config:
        from_attributes = True

class AdviceRequest(BaseModel):
    bmi: float
    age: int  # Added age
    gender: str  # Added gender
    height: float  # Added height
    weight: float  # Added weight
    activity_level: str
    goal: str

class AdviceResponse(BaseModel):
    id: int  # Added ID
    advice_text: str
    meal_plan: str | None  # Added meal plan
    workout_plan: str | None  # Added workout plan
    health_analysis: str | None  # Added health analysis
    recommended_calories: float | None  # Added calories
    is_edited: Optional[bool] = False  # Make is_edited Optional with default False for backward compatibility with NULL values in DB
    created_at: datetime
    edited_at: datetime | None  # Track edit time

    class Config:
        from_attributes = True

class AdviceUpdateRequest(BaseModel):  # New schema for editing
    advice_text: str | None = None
    meal_plan: str | None = None
    workout_plan: str | None = None
    health_analysis: str | None = None
    recommended_calories: float | None = None

class FoodAnalysisRequest(BaseModel):
    image_url: str

class FoodAnalysisResponse(BaseModel):
    food_name: str
    calories: float

class DailyMealCreate(BaseModel):
    food_name: str
    calories: float
    protein: float = 0
    carbs: float = 0
    fat: float = 0
    quantity: Optional[float] = None
    unit: Optional[str] = None

class DailyMealUpdate(BaseModel):
    food_name: Optional[str] = None
    quantity: Optional[float] = None
    calories: Optional[float] = None
    protein: Optional[float] = None
    carbs: Optional[float] = None
    fat: Optional[float] = None
    unit: Optional[str] = None

class DailyMealResponse(BaseModel):
    id: int
    food_name: str
    calories: float
    protein: float
    carbs: float
    fat: float
    quantity: Optional[float]
    unit: Optional[str]
    date: str
    created_at: datetime

    class Config:
        from_attributes = True
