# =========================
# Build React frontend
# =========================
FROM node:18-alpine AS frontend-build

WORKDIR /app/client-app

COPY client-app/package*.json ./
RUN npm install

COPY client-app/ .
RUN npm run build

# =========================
# FastAPI backend
# =========================
FROM python:3.11-slim

WORKDIR /app

# Install backend dependencies
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend code
COPY backend/ ./backend

# Copy built frontend into backend static folder
COPY --from=frontend-build /app/client-app/dist ./backend/static

# Expose FastAPI port
EXPOSE 8000

# Run FastAPI
CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8000"]