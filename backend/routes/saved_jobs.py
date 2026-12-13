
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models.job import Job
from models.application import Application
from schemas.job import JobSaveRequest
from schemas.application import ApplicationStatusUpdate
from services.job_storage_service import save_job_to_database

router = APIRouter(
    prefix="/api/jobs",
    tags=["Saved Jobs"],
)


@router.post("/save")
def save_job(
    job_data: JobSaveRequest,
    db: Session = Depends(get_db),
):
    return save_job_to_database(db, job_data)


@router.get("/saved")
def get_saved_jobs(db: Session = Depends(get_db)):
    applications = (
        db.query(Application, Job)
        .join(Job, Application.job_id == Job.id)
        .order_by(Application.created_at.desc())
        .all()
    )

    return {
        "total": len(applications),
        "jobs": [
            {
                "id": job.id,
                "external_id": job.external_id,
                "title": job.title,
                "company": job.company,
                "location": job.location,
                "description": job.description,
                "salary": job.salary,
                "employment_type": job.employment_type,
                "experience": job.experience,
                "apply_url": job.apply_url,
                "source": job.source,
                "status": application.status,
            }
            for application, job in applications
        ],
    }


@router.patch("/saved/{job_id}/status")
def update_application_status(
    job_id: int,
    status_data: ApplicationStatusUpdate,
    db: Session = Depends(get_db),
):
    application = (
        db.query(Application)
        .filter(Application.job_id == job_id)
        .first()
    )

    if not application:
        raise HTTPException(
            status_code=404,
            detail="Application not found.",
        )

    application.status = status_data.status

    if status_data.status == "Applied" and not application.applied_at:
        application.applied_at = datetime.now(timezone.utc)

    db.commit()
    db.refresh(application)

    return {
        "message": "Application status updated",
        "job_id": job_id,
        "status": application.status,
    }
