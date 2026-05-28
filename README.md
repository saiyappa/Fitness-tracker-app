# 💪 FitTrack – Fitness Tracker Web Application

## 🚀 Overview

FitTrack is a full-stack fitness tracking web application built using the MERN stack.
It allows users to register, log in, track workouts, monitor progress, and visualize fitness data through interactive charts.


## ✨ Features

* 🔐 User Authentication (Register & Login)
* 📸 Profile Image Upload using Multer
* 🏋️ Workout Tracking System
* 📊 Progress Visualization (Weight Graphs)
* 📁 Dashboard with dynamic sections (Profile, Workout, Progress)
* 🚪 Logout functionality

---

## 🛠️ Tech Stack

### Frontend:

* React (Vite)
* Axios
* React Router DOM
* Chart.js

### Backend:

* Node.js
* Express.js
* MongoDB
* Mongoose
* Multer

---

## 📂 Project Structure

```
fitness-tracker/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── uploads/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   └── App.jsx
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```
git clone https://github.com/your-username/fitness-tracker.git
```

---

### 2️⃣ Backend Setup

```
cd backend
npm install
npm run dev
```

Create a `.env` file:

```
MONGO_URI=mongodb://127.0.0.1:27017/fitnessDB
PORT=5000
```

---

### 3️⃣ Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

## 🌐 API Endpoints

### 🔐 Authentication

* POST `/api/auth/register`
* POST `/api/auth/login`

### 🏋️ Workouts

* POST `/api/workouts`
* GET `/api/workouts/:userId`

### 📊 Progress

* POST `/api/progress`
* GET `/api/progress/:userId`

### 👤 User

* GET `/api/users/:id`

---

## 📊 How It Works

1. User registers with personal details and profile image
2. Logs into the system
3. Adds workouts (sets, reps, duration)
4. Tracks progress (weight updates)
5. Views data in graphical format

---

## 🔥 Future Enhancements

* 🔐 JWT Authentication
* 🔑 Password hashing (bcrypt)
* 📱 Mobile responsiveness
* ☁️ Cloud image storage (Cloudinary)
* 🧠 Smart workout recommendations

---

## 📸 Screenshots
![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-3.png)

Author

**Saiyappa Lokhande** 


 
