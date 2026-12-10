# One image for Render (or any Docker host): builds the React site, then serves it with FastAPI.

# ---- 1. Build the website (frontend/dist)
FROM node:22-slim AS web
WORKDIR /app
COPY package.json package-lock.json ./
COPY frontend/package.json frontend/
# --ignore-scripts: skips the local virtualenv setup (postinstall); the API gets its own Python below.
RUN npm ci --ignore-scripts --workspace frontend --include-workspace-root=false
COPY frontend frontend
RUN npm run build -w frontend

# ---- 2. Run the API, which also serves the built site
FROM python:3.13-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 DATABASE_PATH=/app/backend/data/eduto.db
WORKDIR /app/backend
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY backend/app app
COPY --from=web /app/frontend/dist /app/frontend/dist
RUN mkdir -p data && useradd --create-home eduto && chown -R eduto /app/backend/data
USER eduto
# Render sets PORT; --proxy-headers so the real visitor IP and https are seen behind Render's proxy.
CMD ["sh", "-c", "exec uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000} --proxy-headers --forwarded-allow-ips='*'"]
