# HealthAI API Documentation

## Base URL
`http://localhost:8000/api`

## Authentication
All endpoints (except `/auth/*`) require JWT token in Authorization header:
\`\`\`
Authorization: Bearer <your_token>
\`\`\`

## Endpoints

### Auth Endpoints

#### Register
\`\`\`
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword",
  "full_name": "John Doe"
}

Response:
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "full_name": "John Doe",
    ...
  }
}
\`\`\`

#### Login
\`\`\`
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword"
}

Response:
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "token_type": "bearer",
  "user": { ... }
}
\`\`\`

### User Profile Endpoints

#### Get Current User
\`\`\`
GET /users/me
Authorization: Bearer <token>

Response:
{
  "id": 1,
  "email": "user@example.com",
  "full_name": "John Doe",
  "gender": "male",
  "age": 25,
  "height": 175,
  "weight": 70,
  "activity_level": "moderate",
  "goal": "maintain",
  "created_at": "2024-11-24T10:30:00",
  "updated_at": "2024-11-24T10:30:00"
}
\`\`\`

#### Update Profile
\`\`\`
PUT /users/me
Authorization: Bearer <token>
Content-Type: application/json

{
  "full_name": "John Updated",
  "gender": "male",
  "age": 26,
  "height": 176,
  "weight": 71,
  "activity_level": "active",
  "goal": "lose"
}
\`\`\`

### BMI Endpoints

#### Calculate BMI
\`\`\`
POST /bmi/calculate
Authorization: Bearer <token>
Content-Type: application/json

{
  "age": 25,
  "gender": "male",
  "height": 175,
  "weight": 70,
  "activity_level": "moderate"
}

Response:
{
  "bmi": 22.9,
  "category": "Normal",
  "bmr": 1700.5,
  "tdee": 2635.8
}
\`\`\`

#### Get BMI History
\`\`\`
GET /bmi/history
Authorization: Bearer <token>

Response:
[
  {
    "id": 1,
    "bmi": 22.9,
    "category": "Normal",
    "bmr": 1700.5,
    "tdee": 2635.8,
    "created_at": "2024-11-24T10:30:00"
  },
  ...
]
\`\`\`

#### Get Latest BMI
\`\`\`
GET /bmi/history/latest
Authorization: Bearer <token>

Response:
{
  "id": 1,
  "bmi": 22.9,
  "category": "Normal",
  "bmr": 1700.5,
  "tdee": 2635.8,
  "created_at": "2024-11-24T10:30:00"
}
\`\`\`

### Nutrition Endpoints

#### Get Nutrition Advice
\`\`\`
POST /nutrition/advice
Authorization: Bearer <token>
Content-Type: application/json

{
  "bmi": 22.9,
  "goal": "lose",
  "activity_level": "moderate"
}

Response:
{
  "advice_text": "Based on your BMI of 22.9 and goal to lose weight...",
  "created_at": "2024-11-24T10:30:00"
}
\`\`\`

#### Get Advice History
\`\`\`
GET /nutrition/advice/history
Authorization: Bearer <token>

Response:
[
  {
    "advice_text": "...",
    "created_at": "2024-11-24T10:30:00"
  },
  ...
]
\`\`\`

### Food Analysis Endpoints

#### Analyze Food Image
\`\`\`
POST /food/analyze
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <image_file>

Response:
{
  "food_name": "Grilled Chicken Breast",
  "calories": 165
}
\`\`\`

#### Get Food History
\`\`\`
GET /food/history
Authorization: Bearer <token>

Response:
[
  {
    "id": 1,
    "food_name": "Grilled Chicken",
    "calories": 165,
    "created_at": "2024-11-24T10:30:00"
  },
  ...
]
\`\`\`

## Error Responses

### 400 Bad Request
\`\`\`json
{
  "detail": "Email already registered"
}
\`\`\`

### 401 Unauthorized
\`\`\`json
{
  "detail": "Invalid token"
}
\`\`\`

### 404 Not Found
\`\`\`json
{
  "detail": "User not found"
}
\`\`\`

### 500 Internal Server Error
\`\`\`json
{
  "detail": "Internal server error"
}
