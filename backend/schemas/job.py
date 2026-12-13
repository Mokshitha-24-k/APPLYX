
from pydantic import BaseModel, Field
from typing import Optional


class JobSaveRequest(BaseModel):
    id: str
    title: str
    company: Optional[str] = None
    location: Optional[str] = None
    description: Optional[str] = None
    salary: Optional[str] = None
    employmentType: Optional[str] = None
    experience: Optional[str] = None
    postedAt: Optional[str] = None
    applyUrl: Optional[str] = None
    source: str = "Adzuna"
