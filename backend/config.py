from pydantic_settings import BaseSettings
from typing import Optional
import os

class Settings(BaseSettings):
    # Database configuration
    DATABASE_URL: str = os.getenv("DATABASE_URL", "mssql+pyodbc:///?odbc_connect=DRIVER={ODBC Driver 17 for SQL Server};SERVER=localhost;DATABASE=HealthAnalysisDB;UID=sa;PWD=YourPassword;Encrypt=yes;TrustServerCertificate=no;Connection Timeout=30")
    
    # JWT configuration
    SECRET_KEY: str = os.getenv("SECRET_KEY", None)
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # API configuration
    API_HOST: str = "0.0.0.0"
    API_PORT: int = 8000
    API_RELOAD: bool = True
    
    # LLM configuration (optional)
    GEMINI_API_KEY: Optional[str] = None
    
    def __init__(self, **data):
        super().__init__(**data)
        if not self.SECRET_KEY or self.SECRET_KEY == "your-secret-key-here-change-in-production":
            raise ValueError(
                "SECRET_KEY environment variable is not set or using default value. "
                "Run 'python scripts/generate_secret_key.py' to generate a secure key, "
                "then set it in your .env file."
            )
    
    class Config:
        env_file = ".env"

settings = Settings()
