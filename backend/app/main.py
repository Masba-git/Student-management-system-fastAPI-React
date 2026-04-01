from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app import models
from app.database import engine
from app.routes import student, auth

# Create database tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Student Management System API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React app URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(student.router)

@app.get("/")
def root():
    return {"message": "Welcome to Student Management System API"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}