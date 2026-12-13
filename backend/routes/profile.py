
import os
import tempfile

from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models.profile import ApplicantProfile
from services.resume_service import extract_resume

router = APIRouter(
    prefix="/api/profile",
    tags=["Applicant Profile"]
)


@router.get("/")
def get_profile(db: Session = Depends(get_db)):
    profile = (
        db.query(ApplicantProfile)
        .filter(ApplicantProfile.id == 1)
        .first()
    )

    if not profile:
        return {
            "profile": {},
            "exists": False
        }

    return {
        "profile": profile.data or {},
        "exists": True
    }


@router.put("/")
def save_profile(
    payload: dict,
    db: Session = Depends(get_db)
):
    profile = (
        db.query(ApplicantProfile)
        .filter(ApplicantProfile.id == 1)
        .first()
    )

    if not profile:
        profile = ApplicantProfile(
            id=1,
            data=payload
        )
        db.add(profile)
    else:
        existing_data = dict(profile.data or {})

        # Preserve resume analysis while updating profile fields.
        updated_data = {
            **existing_data,
            **payload
        }

        profile.data = updated_data

    db.commit()
    db.refresh(profile)

    return {
        "message": "Applicant profile saved successfully",
        "profile": profile.data
    }


@router.post("/resume")
async def upload_resume(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF resumes are supported."
        )

    content = await file.read()

    if not content:
        raise HTTPException(
            status_code=400,
            detail="The uploaded file is empty."
        )

    if len(content) > 2 * 1024 * 1024:
        raise HTTPException(
            status_code=400,
            detail="Resume must be smaller than 2 MB."
        )

    temp_path = None

    try:
        with tempfile.NamedTemporaryFile(
            delete=False,
            suffix=".pdf"
        ) as temp_file:
            temp_file.write(content)
            temp_path = temp_file.name

        analysis = extract_resume(temp_path)

        profile = (
            db.query(ApplicantProfile)
            .filter(ApplicantProfile.id == 1)
            .first()
        )

        existing_data = dict(profile.data or {}) if profile else {}

        # Store extracted resume information in the database.
        existing_data["resume_analysis"] = {
            "file_name": analysis["file_name"],
            "skills": analysis["skills"],
            "certifications": analysis["certifications"],
            "projects": analysis["projects"],
            "resume_text": analysis["resume_text"],
            "pages": analysis["pages"]
        }

        if not profile:
            profile = ApplicantProfile(
                id=1,
                data=existing_data
            )
            db.add(profile)
        else:
            # Explicit reassignment ensures SQLAlchemy detects JSON changes.
            profile.data = existing_data

        db.commit()
        db.refresh(profile)

        return {
            "message": "Resume uploaded and analyzed successfully.",
            "analysis": {
                "file_name": analysis["file_name"],
                "skills": analysis["skills"],
                "certifications": analysis["certifications"],
                "projects": analysis["projects"],
                "pages": analysis["pages"]
            }
        }

    except HTTPException:
        db.rollback()
        raise

    except Exception as error:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail=f"Resume processing failed: {str(error)}"
        )

    finally:
        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)
