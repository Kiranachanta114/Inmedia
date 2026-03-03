# Social Media Web Application

A full-stack Social Media Web Application built using React.js and Django REST Framework.  
This platform allows users to create posts, upload images, like, comment, and interact in a dynamic social feed environment.

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios

### Backend
- Django
- Django REST Framework
- MYSQL
- JWT Authentication

---

## Features

- User Registration & Login Authentication
- Create, Edit, Delete Posts
- Image Upload Support
- Like and Unlike Posts
- Comment on Posts
- Dynamic Feed Updates
- User Profile Page
- Responsive UI Design

---

## Project Structure

social-media-app/
│
├── backend/
│   ├── Django project files
│   └── API endpoints
│
├── frontend/
│   ├── React components
│   ├── Pages
│   └── Services (API calls)
│
└── README.md

---

## Installation & Setup

### Clone the Repository

git clone https://github.com/your-username/Social-media-app.git  
cd Social-media-app

---

### Backend Setup (Django)

cd backend  
pip install -r requirements.txt  
python manage.py migrate  
python manage.py runserver  

Backend runs at:  
http://127.0.0.1:8000/

---

###  Frontend Setup (React)

cd frontend  
npm install  
npm start  

Frontend runs at:  
http://localhost:3000/

---

##  API Endpoints (Sample)

- POST /api/register/
- POST /api/login/
- GET /api/posts/
- POST /api/posts/
- PUT /api/posts/<id>/
- DELETE /api/posts/<id>/

---

##  Learning Outcomes

- Built secure authentication system using JWT
- Designed RESTful APIs using Django REST Framework
- Integrated React frontend with backend APIs
- Implemented full CRUD operations
- Improved UI/UX with responsive design

---

##  Future Improvements

- Real-time chat feature
- Notifications system
- Follow/Unfollow users
- Deployment on AWS / Render / Vercel

---

##  Author

Kiran Sai Pavan
