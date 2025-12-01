# HealthAI - Complete Health Analysis System

A full-stack web application for health tracking, nutrition analysis, and personalized health recommendations. Built with FastAPI backend, Next.js frontend, and SQL Server database.

## Project Overview

HealthAI is a comprehensive health analysis platform that helps users track their BMI, analyze food nutrition, and receive AI-powered health recommendations. The system includes:

- **User Authentication**: Secure registration and login with JWT tokens
- **Health Metrics**: BMI calculation with personalized metrics (BMR, TDEE)
- **Food Analysis**: AI-powered calorie estimation from food images
- **Nutrition Advice**: LLM-based personalized nutrition recommendations
- **Data Persistence**: Complete history of all calculations and analyses

## Architecture

### Backend (FastAPI)
- RESTful API with JWT authentication
- SQLAlchemy ORM for database operations
- Modular router structure for scalability
- Integration with Google Gemini for AI features

### Frontend (Next.js)
- Server and client-side rendering
- Protected routes with authentication checks
- Real-time data synchronization with backend
- Responsive design with Tailwind CSS

### Database (SQL Server)
- Normalized schema with 5 main tables
- User profiles with health metrics
- Historical tracking for BMI and nutrition
- Food analysis records

## Quick Start

### Prerequisites
- Python 3.9+ (for backend)
- Node.js 18+ (for frontend)
- SQL Server (or SQLite for development)

### Backend Setup

1. Navigate to backend directory:
   \`\`\`bash
   cd backend
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   pip install -r requirements.txt
   \`\`\`

3. Create `.env` file (see `SETUP_GUIDE.md` for details):
   \`\`\`bash
   cp .env.example .env
   \`\`\`

4. Start the server:
   \`\`\`bash
   python main.py
   \`\`\`

   Server runs on: `http://localhost:8000`

### Frontend Setup

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Create `.env.local` file:
   \`\`\`
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
   \`\`\`

3. Start development server:
   \`\`\`bash
   npm run dev
   \`\`\`

   Frontend runs on: `http://localhost:3000`

## Features

### User Management
- Secure registration with email validation
- JWT-based authentication
- Profile management with health metrics
- Session tracking

### Health Metrics
- BMI calculation (Body Mass Index)
- BMR calculation (Basal Metabolic Rate)
- TDEE calculation (Total Daily Energy Expenditure)
- Activity level adjustment
- Historical tracking

### Food Analysis
- Image upload and processing
- AI-powered food recognition
- Calorie estimation
- Macro nutrient breakdown
- Historical records

### Nutrition Advice
- LLM-powered personalized recommendations
- Goal-based advice (lose/maintain/gain weight)
- Activity level consideration
- Historical advice tracking

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### User Profile
- `GET /api/users/me` - Get current user
- `PUT /api/users/me` - Update profile

### BMI
- `POST /api/bmi/calculate` - Calculate BMI
- `GET /api/bmi/history` - Get BMI history
- `GET /api/bmi/history/latest` - Get latest BMI

### Nutrition
- `POST /api/nutrition/advice` - Get advice
- `GET /api/nutrition/advice/history` - Get advice history

### Food
- `POST /api/food/analyze` - Analyze food image
- `GET /api/food/history` - Get food history

See `backend/API_ENDPOINTS.md` for detailed documentation.

## File Structure

\`\`\`
├── backend/
│   ├── routers/              # API endpoints
│   ├── utils/                # Helper functions
│   ├── database.py           # ORM models and setup
│   ├── security.py           # JWT and auth
│   ├── schemas.py            # Pydantic models
│   ├── config.py             # Configuration
│   ├── main.py               # FastAPI app
│   └── requirements.txt       # Dependencies
│
├── app/
│   ├── login/                # Login page
│   ├── register/             # Registration page
│   ├── dashboard/            # Main dashboard
│   ├── profile/              # User profile
│   ├── bmi/                  # BMI calculator
│   ├── food-analysis/        # Food analysis
│   ├── nutrition-advice/     # Nutrition advice
│   ├── history/              # Data history
│   └── page.tsx              # Landing page
│
├── components/               # React components
├── lib/                      # Utilities and hooks
└── public/                   # Static assets
\`\`\`

## Environment Variables

### Backend (.env)
- `DATABASE_URL` - SQL Server connection string
- `SECRET_KEY` - JWT secret key
- `GEMINI_API_KEY` - Google Generative AI key (optional)

### Frontend (.env.local)
- `NEXT_PUBLIC_API_BASE_URL` - Backend API URL

## Database Schema

### Users Table
- UserID (PK)
- Email, PasswordHash, FullName
- Gender, Age, Height, Weight
- ActivityLevel, Goal
- CreatedAt, UpdatedAt

### BMIHistory Table
- HistoryID (PK)
- UserID (FK)
- BMI, Category, BMR, TDEE
- CreatedAt

### AdviceHistory Table
- AdviceID (PK)
- UserID (FK)
- BMI, Goal, AdviceText
- CreatedAt

### FoodHistory Table
- FoodID (PK)
- UserID (FK)
- ImageURL, FoodName, Calories
- CreatedAt

### Sessions Table
- SessionID (PK)
- UserID (FK)
- Token, CreatedAt, ExpiresAt

## Technology Stack

**Backend:**
- FastAPI 0.104.1
- SQLAlchemy 2.0.23
- Python-jose (JWT)
- Bcrypt (password hashing)
- Google Generative AI

**Frontend:**
- Next.js 15
- React 19
- Tailwind CSS
- Recharts (charts)
- shadcn/ui (components)

**Database:**
- SQL Server / SQLite (development)

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Secure HTTP-only cookies
- CORS protection
- SQL injection prevention via ORM
- Input validation with Pydantic

## Development Notes

### Testing the API
Use the provided Postman collection or curl commands. See `backend/API_ENDPOINTS.md` for examples.

### Extending the System
1. Add new API routes in `backend/routers/`
2. Create corresponding frontend pages in `app/`
3. Use existing patterns for API calls in `lib/services/`

### Database Changes
1. Modify models in `backend/database.py`
2. SQLAlchemy will auto-create tables on startup

## Troubleshooting

### Backend won't start
- Verify Python 3.9+
- Check .env file exists and is correct
- Ensure SQL Server is running
- Check port 8000 is available

### Frontend won't connect to backend
- Verify backend is running on port 8000
- Check NEXT_PUBLIC_API_BASE_URL in .env.local
- Look for CORS errors in browser console

### Database errors
- For SQL Server: Install ODBC driver 17
- For SQLite: Change DATABASE_URL to `sqlite:///./test.db`
- Check user has permissions to create databases

## Future Enhancements

- Mobile app (React Native)
- Advanced analytics dashboard
- Meal planning integration
- Workout recommendations
- Social features (share progress)
- Push notifications
- Offline support

## License

MIT

## Support

For issues or questions, please create an issue in the repository.


