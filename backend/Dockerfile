FROM python:3.12-slim

# working folder inside container
WORKDIR /app

# copy requirements first (cache optimization)
COPY requirements.txt .

# install dependencies
RUN pip install --default-timeout=1000 --no-cache-dir -r requirements.txt

# copy project files
COPY . .

# expose django port
EXPOSE 8000

# run migrations + start server
CMD ["sh", "-c", "python manage.py migrate && python manage.py runserver 0.0.0.0:8000"]
