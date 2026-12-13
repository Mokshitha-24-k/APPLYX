
from datetime import datetime

from sqlalchemy.orm import Session

from models.job import Job
from models.application import Application
from schemas.job import JobSaveRequest


def save_job_to_database(db: Session, job_data: JobSaveRequest):
    existing_job = (
        db.query(Job)
        .filter(
            Job.source == job_data.source,
            Job.external_id == job_data.id,
        )
        .first()
    )

    if existing_job:
        application = (
            db.query(Application)
            .filter(Application.job_id == existing_job.id)
            .first()
        )

        if not application:
            db.add(Application(job_id=existing_job.id))
            db.commit()

        return {
            "message": "Job already exists",
            "job_id": existing_job.id,
            "already_saved": True,
        }

    posted_at = None

    if job_data.postedAt:
        try:
            posted_at = datetime.fromisoformat(
                job_data.postedAt.replace("Z", "+00:00")
            )
        except ValueError:
            posted_at = None

    new_job = Job(
        external_id=job_data.id,
        source=job_data.source,
        title=job_data.title,
        company=job_data.company,
        location=job_data.location,
        description=job_data.description,
        salary=job_data.salary,
        employment_type=job_data.employmentType,
        experience=job_data.experience,
        posted_at=posted_at,
        apply_url=job_data.applyUrl,
    )

    db.add(new_job)
    db.flush()

    new_application = Application(job_id=new_job.id)
    db.add(new_application)

    db.commit()
    db.refresh(new_job)

    return {
        "message": "Job saved successfully",
        "job_id": new_job.id,
        "already_saved": False,
    }
