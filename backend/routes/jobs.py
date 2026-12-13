
from fastapi import APIRouter, Query, Depends
from sqlalchemy.orm import Session

from database import get_db
from models.profile import ApplicantProfile
from services.adzuna_service import search_adzuna_jobs
from services.job_matching_service import calculate_job_match

router = APIRouter(prefix="/api/jobs", tags=["Jobs"])


@router.get("/search")
async def search_jobs(
    keyword: str = Query(..., min_length=2),
    location: str = Query(""),
    page: int = Query(1, ge=1),
    db: Session = Depends(get_db),
):
    # Fetch jobs from Adzuna
    result = await search_adzuna_jobs(
        keyword=keyword,
        location=location,
        page=page,
        results_per_page=10,
    )

    # Retrieve the applicant's saved profile
    saved_profile = (
        db.query(ApplicantProfile)
        .filter(ApplicantProfile.id == 1)
        .first()
    )

    profile = saved_profile.data if saved_profile else {}

    # Calculate a match score for every job
    for job in result.get("jobs", []):
        match = calculate_job_match(job, profile)
        job.update(match)

    # Show highest matching jobs first
    result["jobs"].sort(
        key=lambda job: job.get("match_score", 0),
        reverse=True,
    )

    return result
