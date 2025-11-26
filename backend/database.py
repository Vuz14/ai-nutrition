from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime, Text, ForeignKey, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship
from datetime import datetime
import os
from dotenv import load_dotenv

load_dotenv()

# DATABASE_URL format: mssql+pyodbc:///?odbc_connect=DRIVER={ODBC Driver 17 for SQL Server};SERVER=your-server;DATABASE=HealthAnalysisDB;UID=sa;PWD=your-password;Encrypt=yes;TrustServerCertificate=no;Connection Timeout=30
DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise ValueError("DATABASE_URL environment variable is not set. Please configure SQL Server connection in .env file.")

engine = create_engine(
    DATABASE_URL,
    echo=False,
    pool_size=10,
    max_overflow=20,
    pool_pre_ping=True,
    connect_args={
        "timeout": 10,
        "check_same_thread": False,
    }
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Database Models
class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True)
    password_hash = Column(String(255))
    full_name = Column(String(255))
    gender = Column(String(50), nullable=True)
    age = Column(Integer, nullable=True)
    height = Column(Float, nullable=True)
    weight = Column(Float, nullable=True)
    activity_level = Column(String(50), nullable=True)
    goal = Column(String(50), nullable=True)
    avatar_url = Column(String(500), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    bmi_history = relationship("BMIHistory", back_populates="user", cascade="all, delete-orphan")
    advice_history = relationship("AdviceHistory", back_populates="user", cascade="all, delete-orphan")
    food_history = relationship("FoodHistory", back_populates="user", cascade="all, delete-orphan")
    sessions = relationship("Session", back_populates="user", cascade="all, delete-orphan")
    daily_meals = relationship("DailyMeal", back_populates="user", cascade="all, delete-orphan")

class BMIHistory(Base):
    __tablename__ = "bmi_history"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), index=True)
    bmi = Column(Float)
    category = Column(String(50))
    bmr = Column(Float)
    tdee = Column(Float)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    user = relationship("User", back_populates="bmi_history")

class AdviceHistory(Base):
    __tablename__ = "advice_history"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), index=True)
    bmi = Column(Float)
    category = Column(String(50))  # Added BMI category
    age = Column(Integer)  # Added user age for context
    gender = Column(String(50))  # Added user gender
    height = Column(Float)  # Added height
    weight = Column(Float)  # Added weight
    activity_level = Column(String(50))
    goal = Column(String(50))
    advice_text = Column(Text)
    meal_plan = Column(Text, nullable=True)  # Added meal plan
    workout_plan = Column(Text, nullable=True)  # Added workout plan
    health_analysis = Column(Text, nullable=True)  # Added health analysis
    recommended_calories = Column(Float, nullable=True)  # Added calorie recommendation
    is_edited = Column(Boolean, default=False)  # Track if user edited
    edited_at = Column(DateTime, nullable=True)  # Track edit timestamp
    created_at = Column(DateTime, default=datetime.utcnow)
    
    user = relationship("User", back_populates="advice_history")

class FoodHistory(Base):
    __tablename__ = "food_history"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), index=True)
    image_url = Column(String(500))
    food_name = Column(String(255))
    calories = Column(Float)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    user = relationship("User", back_populates="food_history")

class Session(Base):
    __tablename__ = "sessions"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), index=True)
    token = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)
    expires_at = Column(DateTime)
    
    user = relationship("User", back_populates="sessions")

class DailyMeal(Base):
    __tablename__ = "daily_meals"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), index=True)
    date = Column(String(10), index=True)  # Format: YYYY-MM-DD
    food_name = Column(String(255))
    calories = Column(Float)
    protein = Column(Float, default=0)
    carbs = Column(Float, default=0)
    fat = Column(Float, default=0)
    quantity = Column(Float, nullable=True)
    unit = Column(String(50), nullable=True)  # e.g., "g", "cup", "oz"
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    user = relationship("User", back_populates="daily_meals")

class AdminAccount(Base):
    __tablename__ = "admin_accounts"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(100), unique=True, index=True)
    password_hash = Column(String(255))
    email = Column(String(255), unique=True, nullable=True)
    full_name = Column(String(255), nullable=True)
    role = Column(String(50), default="admin")
    is_active = Column(Boolean, default=True)
    last_login = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Notification(Base):
    __tablename__ = "notifications"
    
    id = Column(Integer, primary_key=True, index=True)
    type = Column(String(50))  # 'new_user', 'new_nutrition_plan'
    title = Column(String(255))
    message = Column(Text, nullable=True)
    related_user_id = Column(Integer, ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    related_nutrition_id = Column(Integer, ForeignKey("advice_history.id", ondelete="SET NULL"), nullable=True)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    read_at = Column(DateTime, nullable=True)

# Create all tables
Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
