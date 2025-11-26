# Health Analysis App - Backend

Backend Flask cho ứng dụng phân tích sức khỏe, sử dụng Gemini API để phân tích ảnh thức ăn và tạo gợi ý dinh dưỡng.

## Setup

### 1. Lấy Gemini API Key
- Truy cập: https://aistudio.google.com/apikey
- Tạo API Key mới
- Sao chép API Key

### 2. Cấu hình Environment Variables
Mở file `backend/.env` và thêm API Key:
\`\`\`
GEMINI_API_KEY=your_key_here
PORT=5000
\`\`\`

### 3. Chạy Backend

**Windows (PowerShell):**
\`\`\`powershell
cd backend
.\run.ps1
\`\`\`

**Mac/Linux:**
\`\`\`bash
cd backend
chmod +x run.sh
./run.sh
\`\`\`

**Hoặc chạy thủ công:**
\`\`\`bash
# Tạo virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (Mac/Linux)
source venv/bin/activate

# Cài dependencies
pip install -r requirements.txt

# Chạy server
python main.py
\`\`\`

Backend sẽ chạy tại: `http://localhost:5000`

## API Endpoints

### 1. Health Check
\`\`\`
GET /api/health
\`\`\`
Response: `{"status": "healthy"}`

### 2. Analyze Food Image
\`\`\`
POST /api/vision/analyze
Content-Type: multipart/form-data

Body:
- image: [image file]
\`\`\`
Response:
\`\`\`json
{
  "food_name": "Pizza",
  "portion": "2 slices",
  "calories": 550,
  "protein": 25,
  "carbs": 68,
  "fat": 18,
  "micronutrients": [...]
}
\`\`\`

### 3. Generate Nutrition Advice
\`\`\`
POST /api/advice/generate
Content-Type: application/json

Body:
{
  "age": 25,
  "weight": 70,
  "height": 175,
  "gender": "male",
  "goal": "lose weight",
  "activityLevel": "moderate"
}
\`\`\`
Response:
\`\`\`json
{
  "daily_calories": 2200,
  "macros": {...},
  "meal_plan": [...],
  "exercises": [...],
  "health_tips": [...]
}
\`\`\`

### 4. Calculate BMI
\`\`\`
POST /api/calculate/bmi
Content-Type: application/json

Body:
{
  "weight": 70,
  "height": 175
}
\`\`\`
Response:
\`\`\`json
{
  "bmi": 22.86,
  "status": "normal",
  "weight": 70,
  "height": 175
}
\`\`\`

## Troubleshooting

### Port 5000 already in use
Thay đổi PORT trong `.env`:
\`\`\`
PORT=5001
\`\`\`

### API Key không hợp lệ
Kiểm tra lại: https://aistudio.google.com/apikey

### CORS Error
Backend đã có `CORS(app)` - nếu vẫn lỗi, kiểm tra frontend URL trong `lib/services/api.ts`
