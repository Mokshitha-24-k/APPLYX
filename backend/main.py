
import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import Base, engine

# Models
from models.job import Job
from models.application import Application
from models.profile import ApplicantProfile

# Routes
from routes.jobs import router as jobs_router
from routes.saved_jobs import router as saved_jobs_router
from routes.profile import router as profile_router


# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="APPLYX API",
    description="Backend API for the APPLYX Job Application Autopilot",
    version="1.0.0",
)


# Frontend URLs allowed to access the backend.
frontend_origins = [
    "http://localhost:5173",
]

# Add deployed frontend URL through an environment variable.
deployed_frontend = os.getenv("FRONTEND_URL")

if deployed_frontend:
    frontend_origins.append(deployed_frontend.rstrip("/"))


app.add_middleware(
    CORSMiddleware,
    allow_origins=frontend_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register API routes
app.include_router(jobs_router)
app.include_router(saved_jobs_router)
app.include_router(profile_router)


@app.get("/")
async def root():
    return {
        "message": "Welcome to APPLYX API",
        "status": "running",
    }


@app.get("/health")
async def health_check():
    return {
        "service": "APPLYX",
        "status": "healthy",
    }
