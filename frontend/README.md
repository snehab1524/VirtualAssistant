# 🧠 AI-Powered Virtual Assistant

A modern, full-stack Virtual Assistant web application built with React, Node.js, and Google's Gemini AI. This highly customizable assistant uses browser-based Speech Recognition and Synthesis to provide a completely hands-free, conversational UI experience.

---

## ✨ Features

- **🗣️ Voice-Activated Interaction**: Uses the Web Speech API for continuous speech recognition and text-to-speech synthesis. 
- **🤖 Powered by Gemini AI**: Integrates with Google's Gemini API for dynamic, contextual, and intelligent conversation responses.
- **🎯 Intelligent Hotword Detection**: Features a custom fuzzy-matching algorithm (Levenshtein distance) that accurately detects the assistant's name even when speech-to-text APIs mishear or misspell it.
- **🎨 Highly Customizable**: Users can personalize their assistant by assigning a custom name and uploading a unique avatar (managed securely via Cloudinary).
- **⚡ Actionable Commands**: Built-in support for executing direct commands such as:
  - Performing Google or YouTube searches.
  - Getting the current Date, Day, Time, or Month.
  - Launching quick tools like the Calculator, Weather, Facebook, or Instagram.
- **📱 Premium UI/UX**: Designed with a sleek, glassmorphic aesthetic using Tailwind CSS. Features dynamic pulsing orbs, fluid transitions, and a beautifully structured conversational chat interface.
- **🔐 Secure Authentication**: Includes full user authentication and session management using JWT cookies.
- **📜 Conversation History**: Keeps track of all your past commands, seamlessly displayed in an interactive sidebar.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v3
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **APIs**: Web Speech API (Recognition & Synthesis)

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (with Mongoose)
- **AI Integration**: Google Gemini API
- **Storage**: Cloudinary (for handling user avatar uploads)
- **Security**: JWT (JSON Web Tokens), bcrypt

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed, along with a MongoDB database URI and API keys for Cloudinary and Gemini.

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd virtualAssistant
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend/` directory with the following variables:
```env
PORT=5001
MONGODB_URI=<Your MongoDB Connection String>
JWT_SECRET=<Your JWT Secret>
GEMINI_API_KEY=<Your Gemini API Key>

# Cloudinary Setup
CLOUDINARY_CLOUD_NAME=<Your Cloud Name>
CLOUDINARY_API_KEY=<Your API Key>
CLOUDINARY_API_SECRET=<Your API Secret>
```
Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal window:
```bash
cd frontend
npm install
```
Create a `.env` file in the `frontend/` directory (if required for your server URL mapping), or ensure `serverUrl` in your Context points to `http://localhost:5001`.

Start the frontend development server:
```bash
npm run dev
```

### 4. Open the App
Visit `http://localhost:5173` in your browser. Create an account, customize your assistant's name and image, and start talking!

---

## 💡 How to Use
1. **Login/Register**: Securely create your profile.
2. **Customize**: Go to the "Customize Assistant" menu in the sidebar to change the assistant's name and avatar.
3. **Speak**: The microphone is always listening. Simply address the assistant by its name (e.g., "Hey Jarvis, what is the weather today?") and it will answer out loud and on screen!

---

## 📝 License
This project is open-source and available under the [MIT License](LICENSE).
