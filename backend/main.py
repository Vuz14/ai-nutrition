from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

from routers import auth, users, bmi, nutrition, food, admin, admin_auth

load_dotenv()

app = FastAPI(
    title="HealthAI API",
    description="Health analysis and nutrition recommendation API",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# Routers
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(users.router, prefix="/api/users", tags=["users"])
app.include_router(bmi.router, prefix="/api/bmi", tags=["bmi"])
app.include_router(nutrition.router, prefix="/api/nutrition", tags=["nutrition"])
app.include_router(food.router, prefix="/api/food", tags=["food"])
app.include_router(admin.router, prefix="/api/admin", tags=["admin"])
app.include_router(admin_auth.router, prefix="/api/admin-auth", tags=["admin-auth"])

@app.get("/api/health")
def health_check():
    return {"status": "healthy"}

@app.get("/")
def root():
    return {"message": "HealthAI API running"}

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
