
import re


def split_values(value):
    """Convert profile fields into a clean list of lowercase values."""
    if isinstance(value, list):
        return [
            str(item).strip().lower()
            for item in value
            if item
        ]

    if not value:
        return []

    return [
        item.strip().lower()
        for item in re.split(r"[,;\n]", str(value))
        if item.strip()
    ]


def calculate_job_match(job, profile):
    """Calculate a transparent rule-based job match score."""

    score = 0
    reasons = []

    title = (job.get("title") or "").lower()
    description = (job.get("description") or "").lower()
    location = (job.get("location") or "").lower()

    # 1. Combine manually entered and resume-extracted skills.
    resume_analysis = profile.get("resume_analysis") or {}

    profile_skills = split_values(profile.get("skills"))
    resume_skills = split_values(resume_analysis.get("skills"))

    skills = list(dict.fromkeys(profile_skills + resume_skills))

    matched_skills = [
        skill for skill in skills
        if skill in title or skill in description
    ]

    # Give up to 50 points based on skill coverage.
    if skills:
        skill_score = round(
            (len(matched_skills) / len(skills)) * 50
        )
        score += skill_score

    if matched_skills:
        reasons.append(
            "Matching skills: " + ", ".join(matched_skills)
        )

    # 2. Preferred roles — 25 points.
    preferred_roles = split_values(profile.get("preferredRoles"))

    matched_roles = [
        role for role in preferred_roles
        if role in title
    ]

    if matched_roles:
        score += 25
        reasons.append(
            "Matches preferred role: " + ", ".join(matched_roles)
        )

    # 3. Preferred locations — 15 points.
    preferred_locations = split_values(
        profile.get("preferredLocations")
    )

    if any(place in location for place in preferred_locations):
        score += 15
        reasons.append("Matches preferred location")

    # 4. Fresher suitability — 10 points.
    fresher_keywords = [
        "fresher", "entry level", "entry-level",
        "junior", "intern", "internship",
        "graduate", "trainee", "associate"
    ]

    experience_level = (
        profile.get("experienceLevel") or ""
    ).lower()

    if experience_level == "fresher":
        if any(word in title for word in fresher_keywords):
            score += 10
            reasons.append("Suitable entry-level or internship title")

    experience = job.get("experience") or "Not specified"

    experience_unverified = experience.strip().lower() in [
        "not specified", "unknown", "n/a", ""
    ]

    return {
        "match_score": min(score, 100),
        "matched_skills": matched_skills,
        "match_reasons": reasons,
        "experience_requirement": experience,
        "experience_unverified": experience_unverified,
    }
