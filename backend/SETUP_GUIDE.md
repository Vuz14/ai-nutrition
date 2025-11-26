# HealthAI Backend Setup Guide

## Prerequisites

- Python 3.9+
- SQL Server (local or cloud instance)
- pip package manager

## Installation Steps

### 1. Install Dependencies

\`\`\`bash
cd backend
pip install -r requirements.txt
\`\`\`

### 2. Environment Configuration

Create a `.env` file in the `backend` directory with the following variables:

\`\`\`env
# Database Configuration
DATABASE_URL=mssql+pyodbc:///?odbc_connect=DRIVER={ODBC Driver 17 for SQL Server};SERVER=localhost;DATABASE=HealthAnalysisDB;UID=sa;PWD=YourPassword

# JWT Configuration
SECRET_KEY=your-secret-key-here-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# API Configuration
API_HOST=0.0.0.0
API_PORT=8000
API_RELOAD=True

# LLM Configuration (Optional - for AI advice)
GEMINI_API_KEY=your-gemini-api-key-here
\`\`\`

### 3. Database Setup (SQL Server)

If using SQL Server:

1. Create a new database named `HealthAnalysisDB`:
\`\`\`sql
CREATE DATABASE HealthAnalysisDB;
USE HealthAnalysisDB;
\`\`\`

2. Tables will be automatically created by SQLAlchemy when you run the app for the first time.

### 4. Run the Backend Server

\`\`\`bash
python main.py
\`\`\`

The server will start on `http://localhost:8000`

### 5. Verify Installation

Navigate to: `http://localhost:8000/api/health`

You should see:
\`\`\`json
{
  "status": "healthy",
  "message": "Backend is running"
}
\`\`\`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### User Profile
- `GET /api/users/me` - Get current user profile
- `PUT /api/users/me` - Update user profile

### BMI Calculator
- `POST /api/bmi/calculate` - Calculate BMI and metrics
- `GET /api/bmi/history` - Get BMI history
- `GET /api/bmi/history/latest` - Get latest BMI record

### Nutrition
- `POST /api/nutrition/advice` - Get nutrition advice (requires GEMINI_API_KEY)
- `GET /api/nutrition/advice/history` - Get advice history

### Food Analysis
- `POST /api/food/analyze` - Analyze food image
- `GET /api/food/history` - Get food analysis history

## Using SQLite for Development

If you don't have SQL Server, you can use SQLite for development:

Update `.env`:
\`\`\`env
DATABASE_URL=sqlite:///./test.db
\`\`\`

## Troubleshooting

### Database Connection Error
- Verify SQL Server is running
- Check DATABASE_URL in .env is correct
- Ensure ODBC driver is installed: `{ODBC Driver 17 for SQL Server}`

### Import Errors
- Run: `pip install --upgrade pip`
- Run: `pip install -r requirements.txt` again

### Port Already in Use
- Change `API_PORT` in `.env` to an available port

## Deployment

For production deployment:
1. Change `SECRET_KEY` to a secure random value
2. Set `API_RELOAD=False`
3. Use a production WSGI server like Gunicorn:
\`\`\`bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 main:app
