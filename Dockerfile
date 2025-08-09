# Use Python 3.11 slim as base
FROM python:3.11-slim

# Set working directory inside container
WORKDIR /app

# Copy dependency list and install them
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of your project files into container
COPY . .

# Expose port 5000 for Flask
EXPOSE 5000

# Start the Flask app using Gunicorn
# Change 'main:app' if your Flask instance is named differently or file is not 'main.py'
CMD ["gunicorn", "main:app", "--bind", "0.0.0.0:5000"]
