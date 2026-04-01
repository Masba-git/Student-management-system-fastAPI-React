# Student Management System

A full-stack student management system built with FastAPI (backend) and React (frontend).

## Features

### Backend
- JWT Authentication
- CRUD operations for students
- Search functionality
- Pagination
- SQLite/PostgreSQL database
- Input validation
- CORS enabled

### Frontend
- User authentication (Login/Register)
- Dashboard with statistics
- Student listing with pagination
- Add/Edit/Delete students
- Search students
- Responsive design with Bootstrap
- Form validation
- JWT token management

## Prerequisites

- Python 3.8+
- Node.js 14+
- npm or yarn

## Quick Start

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload