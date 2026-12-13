
import os
import httpx

from dotenv import load_dotenv
from fastapi import HTTPException

load_dotenv()

ADZUNA_APP_ID = os.getenv("ADZUNA_APP_ID")
ADZUNA_APP_KEY = os.getenv("ADZUNA_APP_KEY")

ADZUNA_BASE_URL = "https://api.adzuna.com/v1/api"


async def search_adzuna_jobs(
    keyword: str,
    location: str = "",
    page: int = 1,
    results_per_page: int = 10,
):
    """
    Search real job listings using the Adzuna India API.
    """

    if not ADZUNA_APP_ID or not ADZUNA_APP_KEY:
        raise HTTPException(
            status_code=500,
            detail="Adzuna API credentials are not configured.",
        )

    if not keyword.strip():
        raise HTTPException(
            status_code=400,
            detail="Job search keyword cannot be empty.",
        )

    if page < 1:
        raise HTTPException(
            status_code=400,
            detail="Page must be greater than zero.",
        )

    results_per_page = min(max(results_per_page, 1), 20)

    url = (
        f"{ADZUNA_BASE_URL}/jobs/in/search/{page}"
    )

    params = {
        "app_id": ADZUNA_APP_ID,
        "app_key": ADZUNA_APP_KEY,
        "what": keyword,
        "results_per_page": results_per_page,
        "content-type": "application/json",
    }

    if location.strip():
        params["where"] = location.strip()

    try:
        async with httpx.AsyncClient(timeout=20.0) as client:
            response = await client.get(url, params=params)

            response.raise_for_status()
            data = response.json()

    except httpx.HTTPStatusError as exc:
        raise HTTPException(
            status_code=502,
            detail=f"Adzuna API returned status {exc.response.status_code}.",
        )

    except httpx.RequestError:
        raise HTTPException(
            status_code=502,
            detail="Unable to connect to Adzuna API.",
        )

    except ValueError:
        raise HTTPException(
            status_code=502,
            detail="Adzuna returned an invalid response.",
        )

    jobs = []

    for item in data.get("results", []):
        company = item.get("company") or {}
        job_location = item.get("location") or {}

        jobs.append({
            "id": str(item.get("id", "")),
            "title": item.get("title", "Not specified"),
            "company": company.get("display_name", "Not specified"),
            "location": job_location.get(
                "display_name", "Not specified"
            ),
            "description": item.get("description", ""),
            "salary_min": item.get("salary_min"),
            "salary_max": item.get("salary_max"),
            "salary_currency": item.get("salary_currency"),
            "employment_type": item.get("contract_time"),
            "experience": "Not specified",
            "posted_at": item.get("created"),
            "apply_url": item.get("redirect_url"),
            "source": "Adzuna",
        })

    return {
        "source": "Adzuna",
        "keyword": keyword,
        "location": location,
        "total_jobs": data.get("count", len(jobs)),
        "page": page,
        "jobs": jobs,
    }
