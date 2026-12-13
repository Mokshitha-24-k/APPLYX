
import os
import httpx

from mcp.server.fastmcp import FastMCP
from mcp.server.transport_security import TransportSecuritySettings

API_BASE_URL = os.getenv(
    "APPLYX_API_URL",
    "http://127.0.0.1:8000"
)

PORT = int(os.getenv("PORT", "8001"))
HOSTNAME = os.getenv("RENDER_EXTERNAL_HOSTNAME")

allowed_hosts = [HOSTNAME] if HOSTNAME else ["localhost", "127.0.0.1"]

mcp = FastMCP(
    "APPLYX",
    host="0.0.0.0",
    port=PORT,
    transport_security=TransportSecuritySettings(
        allowed_hosts=allowed_hosts
    ),
)


@mcp.tool()
async def search_jobs(keyword: str, location: str = "") -> dict:
    """Search real job openings through APPLYX."""
    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.get(
            f"{API_BASE_URL}/api/jobs/search",
            params={"keyword": keyword, "location": location},
        )
        response.raise_for_status()
        return response.json()


@mcp.tool()
async def save_job(
    id: str,
    title: str,
    company: str = "",
    location: str = "",
    description: str = "",
    salary: str = "",
    employmentType: str = "",
    experience: str = "",
    applyUrl: str = "",
    source: str = "Adzuna",
) -> dict:
    """Save a job permanently in the APPLYX database."""
    payload = {
        "id": id,
        "title": title,
        "company": company,
        "location": location,
        "description": description,
        "salary": salary,
        "employmentType": employmentType,
        "experience": experience,
        "postedAt": None,
        "applyUrl": applyUrl,
        "source": source,
    }
    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.post(
            f"{API_BASE_URL}/api/jobs/save",
            json=payload,
        )
        response.raise_for_status()
        return response.json()


@mcp.tool()
async def get_saved_jobs() -> dict:
    """Retrieve saved jobs and their application statuses."""
    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.get(f"{API_BASE_URL}/api/jobs/saved")
        response.raise_for_status()
        return response.json()


@mcp.tool()
async def update_application_status(job_id: int, status: str) -> dict:
    """Update a saved job's application status."""
    allowed_statuses = ["Saved", "Applied", "Interview", "Rejected", "Offer"]
    if status not in allowed_statuses:
        return {"error": "Invalid status", "allowed_statuses": allowed_statuses}

    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.patch(
            f"{API_BASE_URL}/api/jobs/saved/{job_id}/status",
            json={"status": status},
        )
        response.raise_for_status()
        return response.json()


@mcp.tool()
async def get_applicant_profile() -> dict:
    """Retrieve the applicant's saved profile from APPLYX."""
    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.get(f"{API_BASE_URL}/api/profile/")
        response.raise_for_status()
        return response.json()


@mcp.tool()
async def save_applicant_profile(profile: dict) -> dict:
    """Save or update the applicant's profile in APPLYX."""
    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.put(
            f"{API_BASE_URL}/api/profile/",
            json=profile,
        )
        response.raise_for_status()
        return response.json()


if __name__ == "__main__":
    mcp.run(transport="streamable-http")
