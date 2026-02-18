# Support Ticket System

Full-stack Support Ticket Management System built with:

- **Backend:** Django + Django REST Framework
- **Frontend:** React (Vite)
- **Database:** PostgreSQL
- **LLM Integration:** Google Gemini API (auto ticket classification)
- **Containerization:** Docker + Docker Compose

---

## ✨ Features

### 1️⃣ Submit Ticket
- Title input (required, max 200 chars)
- Description textarea
- Auto category & priority suggestion using LLM
- Editable suggestions
- Loading state during classification
- Form resets after successful submit
- Ticket list updates without page reload

---

### 2️⃣ Ticket List
- Displays newest tickets first
- Shows:
  - Title
  - Description (truncated)
  - Category
  - Priority
  - Status
  - Timestamp
- Filters:
  - Category
  - Priority
  - Status
- Search by title & description (`?search=` support)
- Status update (Admin only)
- Delete ticket (Admin only)

---

### 3️⃣ Stats Dashboard
- Total tickets
- Open tickets count
- Average tickets per day
- Priority breakdown
- Category breakdown
- Auto refresh on new ticket creation

---

### 4️⃣ Role Simulation
- User View:
  - Create tickets
  - View status
- Admin View:
  - Update ticket status
  - Delete tickets

---

## 🧠 LLM Integration

The system uses Google Gemini API to suggest:

- Ticket Category
- Ticket Priority

Suggestions are generated from ticket description.

---

## 🐳 Docker Setup

Project is fully containerized.

### Services

- PostgreSQL database
- Django backend
- React frontend

---

## 🚀 Run Project (One Command)

```bash
docker-compose up --build
🌐 URLs

Frontend:

http://localhost:5173


Backend:

http://localhost:8000


API:

http://localhost:8000/api/

🔑 Environment Variables

Create .env file inside backend:

GOOGLE_API_KEY=your_google_api_key

🧱 Backend Setup (Without Docker)
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt

python manage.py migrate
python manage.py runserver

⚛️ Frontend Setup (Without Docker)
cd frontend
npm install
npm run dev

📦 Tech Stack

Django 6

Django REST Framework

PostgreSQL

React + Vite

Axios

Docker

Google Gemini API

📌 Notes

Docker runs migrations automatically on startup.

API keys are managed via environment variables.

Admin role is simulated in frontend for assessment purposes.

👨‍💻 Author

Support Ticket System – Technical Assessment Project


---

### ⭐ PRO TIP (important for submission)

After creating README:

✔ Place it in **project root** (same level as docker-compose.yml)

---

If you want, I can also give you:

🔥 **“Senior-level polished README”** (the kind that instantly impresses reviewers — layout + badges
