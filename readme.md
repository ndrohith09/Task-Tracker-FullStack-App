# 📝 Task Tracker Application

A simple Task Tracker web application that allows users to:

- Add tasks
- View all tasks
- Mark tasks as completed
- Delete completed tasks

The project is built using FastAPI (backend), React + Tailwind CSS (frontend), and SQLite for storage.

![app](app-preview.jpeg)

## 🏗️ Tech Stack

### Backend

- FastAPI – REST API
- SQLite3 – Database
- SQLAlchemy – ORM
- Uvicorn – ASGI server

### Frontend

- React (TypeScript)
- Vite
- Tailwind CSS

### Deployment

- Docker (single container for frontend + backend)

## 📁 Project Structure

```js
task-tracker/
│
├── backend/
│   ├── main.py
|   ├── tasks.sqlite3
│   ├── requirements.txt
│   └── db/
│       ├── __init__.py
│       ├── models.py
│       ├── schema.py
│       └── database.py
│
├── client-app/
│   ├── src/
│   │   └── App.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── Dockerfile
└── README.md
```

## ⚙️ Backend (FastAPI)

### Features

- REST API for task management
- SQLite database (tasks.sqlite3)
- Serves React build in production (Docker)

### API Endpoints

| Method | Endpoint               | Description            |
| ------ | ---------------------- | ---------------------- |
| POST   | `/tasks`               | Add a new task         |
| GET    | `/tasks`               | Get all tasks          |
| PUT    | `/tasks/{id}/complete` | Mark task as completed |
| DELETE | `/tasks/{id}`          | Delete completed task  |

### ▶️ Run Backend Individually

```sh
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn backend.main:app --reload
```
Backend will run at:

```py
http://127.0.0.1:8000
```

API Docs:
```py
http://127.0.0.1:8000/docs
```

## 🎨 Frontend (React + Tailwind)

### Features

- Input field at top to add tasks
- Task list displayed below
- Complete button for pending tasks
- Delete button for completed tasks
- Clean, responsive UI using Tailwind CSS

### ▶️ Run Frontend Individually

```sh
cd client-app
npm install
npm run dev
```

Frontend will run at:
```py
http://localhost:5173
```
⚠️ Make sure backend is running on port 8000.


## 🐳 Run Full App Using Docker (Recommended)

The Docker setup:
- Builds React app
- Serves it via FastAPI
- Runs everything in one container

### ▶️ Build Docker Image
```sh
docker build -t task-tracker .
```

### ▶️ Run Docker Container
```sh
docker run -p 8000:8000 task-tracker
```

### 🌐 Open Application
```sh
http://localhost:8000
```

### 🧠 How Docker Setup Works

1. React app is built using Node
2. Build output (dist/) is copied into FastAPI
3. FastAPI serves:
- `/` → React index.html
- `/assets` → React static files
- `/tasks` → API endpoints

This allows a single-server deployment.

### 🧪 Database

- Uses SQLite
- File: `tasks.sqlite3`
- Auto-created on first run
- No external DB required