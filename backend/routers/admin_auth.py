from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from database import get_db, AdminAccount
from security import hash_password, verify_password, create_access_token
from config import settings
from pydantic import BaseModel

router = APIRouter()

class AdminLoginRequest(BaseModel):
    username: str
    password: str

class AdminTokenResponse(BaseModel):
    access_token: str
    token_type: str
    admin: dict

@router.post("/login")
async def admin_login(credentials: AdminLoginRequest, db: Session = Depends(get_db)):
    """Admin login endpoint - Authenticates admin users from admin_accounts table"""
    admin = db.query(AdminAccount).filter(AdminAccount.username == credentials.username).first()
    
    if not admin or not verify_password(credentials.password, admin.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    
    if not admin.is_active:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Admin account is inactive")
    
    # Update last login timestamp
    admin.last_login = datetime.utcnow()
    db.commit()
    
    # Create JWT token with admin flag
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": admin.id, "is_admin": True}, 
        expires_delta=access_token_expires
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "admin": {
            "id": admin.id,
            "username": admin.username,
            "email": admin.email,
            "full_name": admin.full_name,
            "role": admin.role
        }
    }

@router.get("/profile")
async def get_admin_profile(credentials: dict = Depends(lambda: {}), db: Session = Depends(get_db)):
    """Get current admin profile information"""
    # Note: In production, extract admin_id from JWT token
    admin_id = 1  # Placeholder - would be extracted from token in production
    admin = db.query(AdminAccount).filter(AdminAccount.id == admin_id).first()
    
    if not admin:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Admin not found")
    
    return {
        "id": admin.id,
        "username": admin.username,
        "email": admin.email,
        "full_name": admin.full_name,
        "role": admin.role,
        "last_login": admin.last_login
    }
