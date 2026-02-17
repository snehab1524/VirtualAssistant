# 🚀 Quick Start Guide

## Starting the Application

### Terminal 1: Backend Server
```bash
cd backend
npm run dev
```
Expected output:
```
✅ Server is running on port 5001
```

### Terminal 2: Frontend Server
```bash
cd frontend
npm run dev
```
Expected output:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

---

## API Endpoints

### Gemini Assistant
```
GET http://localhost:5001/?prompt=<query>&assistantName=<name>&userName=<user>
```

Example:
```
GET http://localhost:5001/?prompt=hello&assistantName=Jarvis&userName=John
```

Response:
```json
{
    "type": "general",
    "userInput": "hello",
    "response": "Hello! I'm Jarvis, your virtual assistant created by John. How can I help you today?"
}
```

### Authentication
- POST `/api/auth/signup` - Register
- POST `/api/auth/signin` - Login  
- GET `/api/auth/logout` - Logout

### User
- GET `/api/user/current` - Get current user
- POST `/api/user/update` - Update assistant
- POST `/api/user/ask` - Ask assistant

---

## Available Assistant Commands

The assistant recognizes:
- **google_search** - "google search [query]"
- **youtube_search** - "youtube search [query]"
- **youtube_play** - "play [song]"
- **calculator_open** - "open calculator"
- **instagram_open** - "open instagram"
- **facebook_open** - "open facebook"
- **weather-show** - "check weather"
- **get_time** - "what's the time"
- **get_date** - "what's today's date"
- **get_day** - "what day is it"
- **get_month** - "what month is it"
- **general** - Any other query

---

## Project Structure

```
virtualAssistant/
├── backend/
│   ├── controllers/
│   │   ├── auth.controllers.js
│   │   └── user.controllers.js (FIXED)
│   ├── models/
│   │   └── user.model.js
│   ├── routes/
│   ├── middlewares/
│   ├── config/
│   ├── gemini.js
│   ├── db.js
│   ├── index.js (FIXED)
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── context/
│   │   │   ├── UserContext.jsx (FIXED)
│   │   │   └── userDataContext.js (NEW)
│   │   ├── pages/
│   │   │   ├── Home.jsx (FIXED)
│   │   │   ├── SignIn.jsx (FIXED)
│   │   │   ├── SignUp.jsx (FIXED)
│   │   │   ├── Customize.jsx (FIXED)
│   │   │   └── Customize2.jsx (FIXED)
│   │   ├── components/
│   │   │   ├── Card.jsx (FIXED)
│   │   │   └── ErrorBoundary.jsx
│   │   ├── App.jsx (FIXED)
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── FIXES_SUMMARY.md (NEW)
└── CODE_REVIEW_FINAL.md (NEW)
```

---

## All Fixes Applied

| File | Issues | Status |
|------|--------|--------|
| backend/index.js | Logging improvement | ✅ FIXED |
| backend/controllers/user.controllers.js | Type handling | ✅ FIXED |
| frontend/src/context/UserContext.jsx | Cascading renders | ✅ FIXED |
| frontend/src/context/userDataContext.js | NEW SEPARATION | ✅ CREATED |
| frontend/src/pages/Home.jsx | Dependencies, cleanup | ✅ FIXED |
| frontend/src/pages/SignIn.jsx | Unused variable | ✅ FIXED |
| frontend/src/pages/SignUp.jsx | Unused variable | ✅ FIXED |
| frontend/src/pages/Customize.jsx | Unused variable | ✅ FIXED |
| frontend/src/pages/Customize2.jsx | Import path | ✅ FIXED |
| frontend/src/components/Card.jsx | Unused variables | ✅ FIXED |
| frontend/src/App.jsx | Unused variable | ✅ FIXED |

---

## Common Commands

### Install dependencies
```bash
# Backend
cd backend && npm install

# Frontend
cd frontend && npm install
```

### Build for production
```bash
# Frontend
npm run build

# Backend uses npm run dev for development
```

### Run tests (if configured)
```bash
npm test
```

---

## Troubleshooting

### Port already in use
```bash
# Kill process on port 5001
netstat -ano | findstr :5001
taskkill /PID <PID> /F

# Kill process on port 5173
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### MongoDB not connecting
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URL in .env
- Default: `mongodb://localhost:27017/jarvis`

### Gemini API not responding
- Verify GEMINI_API_KEY in .env
- Check API key validity at https://aistudio.google.com/app/apikey
- System will fallback to mock responses if API fails

---

## Environment Setup

### Required
- Node.js 16+
- MongoDB 4.4+
- Gemini API Key

### Optional
- Cloudinary account (for image uploads)
- ngrok (for local tunneling)

---

## Status: ✅ READY FOR DEVELOPMENT

All files have been reviewed and fixed. No errors or warnings.

**Last Updated:** January 28, 2026
**Review Status:** APPROVED ✅
