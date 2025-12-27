# 🎓 Internship Management System (PIS5)

This project is a **web-based Internship Management System** designed to manage internships between **students, companies, and administrators**.

It follows a **clean modular architecture** using:
- **Backend:** Django
- **Frontend:** React + TypeScript (Vite)

---

## 📁 Project Structure

bakend_pi_s5/
├── backend/
│ ├── account/ # Authentication & user management
│ ├── administration/ # Admin-specific operations
│ ├── entreprises/ # Company-related logic
│ ├── etudiants/ # Student-related logic
│ ├── backend/ # Django core configuration
│ ├── manage.py
│ └── venv/
│
├── frontend/ # React (Vite + TypeScript)
│
└── rapport/ # Documentation & diagrams

---

## 👥 Actors

- **Étudiant**
  - Upload CV
  - Submit convention & attestation
  - Consult offers and grades
  - Receive notifications

- **Entreprise**
  - Publish internship offers
  - Evaluate students
  - Follow internships

- **Administrateur**
  - Manage students and companies
  - Validate jury grades
  - Share student profiles

---

## 🗄️ Database Design

The database follows:
- **UML Class Diagram**
- **Normalized relational schema**
- Clear separation of concerns

Main entities:
- User (base)
- Etudiant
- Entreprise
- OffreStage
- Stage
- ConventionStage
- AttestationStage
- Note
- Notification

---

## ⚙️ Backend Setup

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install django
python manage.py migrate
python manage.py runserver
⚛️ Frontend Setup
cd frontend
npm install
npm run dev
📌 Technologies Used

Django

Django ORM

React

TypeScript

Vite

PostgreSQL / MySQL (configurable)