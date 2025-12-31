# Stage 1: Build React app
FROM node:18-alpine as frontend-builder

WORKDIR /app
COPY website-frontend/package*.json ./
COPY website-frontend/ ./

# Stage 2: Build Python backend
FROM python:3.9 as backend

ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

WORKDIR /code

# Install Python dependencies
COPY website-backend/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
RUN pip install gunicorn

# Copy backend code
COPY website-backend/ /code/
RUN python manage.py collectstatic --noinput
RUN python manage.py makemigrations && python manage.py migrate

EXPOSE 8080

CMD ["gunicorn", "--bind", "0.0.0.0:8000", "nidcms.wsgi:application"]
