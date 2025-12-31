# Stage 1: Build the React application
FROM node:14-alpine AS build-stage

WORKDIR /app

COPY package.json package-lock.json ./
COPY .env ./
COPY . .

RUN npm install --force

RUN npm run build

# Stage 2: Serve the React build with Django
# Use an official Python runtime as a parent image
FROM python:3.9


# Set environment variables
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

# Set work directory
WORKDIR /code

# Install dependencies
COPY .env /code/
COPY requirements.txt /code/
RUN pip install --no-cache-dir -r requirements.txt

# Install Gunicorn
RUN pip install gunicorn

# Copy project
COPY . /code/
# COPY db.sqlite3 /usr/src/app

# Make migrations and migrate
RUN python manage.py makemigrations
RUN python manage.py migrate
RUN echo "yes" | python manage.py collectstatic

# Expose the port where Gunicorn will run
EXPOSE 8000

# Start Gunicorn
CMD ["gunicorn", "--bind", "0.0.0.0:8000", "nidcms.wsgi:application"]