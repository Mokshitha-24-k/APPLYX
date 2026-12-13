
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

function formatSalary(min, max, currency) {
  if (min == null && max == null) return "Not disclosed";

  const format = (value) =>
    new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 0,
    }).format(value);

  const unit = currency || "INR";

  if (min != null && max != null) {
    return `${unit} ${format(min)} - ${format(max)}`;
  }

  return min != null
    ? `From ${unit} ${format(min)}`
    : `Up to ${unit} ${format(max)}`;
}


function normalizeJob(job) {
  return {
    id: String(job.id),
    title: job.title || "Untitled role",
    company: job.company || "Company not specified",
    location: job.location || "Location not specified",
    description: job.description || "",
    salary: formatSalary(
      job.salary_min,
      job.salary_max,
      job.salary_currency
    ),
    employmentType: job.employment_type || "Not specified",
    experience: job.experience || "Not specified",
    postedAt: job.posted_at || null,
    applyUrl: job.apply_url || null,
    source: job.source || "Adzuna",
    skills: [],

    // Preserve backend job matching information
    match_score: job.match_score ?? 0,
    matched_skills: job.matched_skills || [],
    match_reasons: job.match_reasons || [],
    experience_requirement: job.experience_requirement || "Not specified",
    experience_unverified: job.experience_unverified ?? true,
  };
}


export async function fetchJobs({
  keyword,
  location = "",
  page = 1,
} = {}) {
  if (!keyword || keyword.trim().length < 2) {
    return [];
  }

  const params = new URLSearchParams({
    keyword: keyword.trim(),
    location: location.trim(),
    page: String(page),
  });

  const response = await fetch(
    `${API_BASE_URL}/api/jobs/search?${params.toString()}`
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.detail || "Unable to fetch jobs."
    );
  }

  const data = await response.json();

  return Array.isArray(data.jobs)
    ? data.jobs.map(normalizeJob)
    : [];
}

export default { fetchJobs };
export async function saveJob(job) {
  const response = await fetch(
    `${API_BASE_URL}/api/jobs/save`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: job.id,
        title: job.title,
        company: job.company,
        location: job.location,
        description: job.description,
        salary: job.salary,
        employmentType: job.employmentType,
        experience: job.experience,
        postedAt: job.postedAt,
        applyUrl: job.applyUrl,
        source: job.source,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Unable to save job.");
  }

  return data;
}

export async function fetchSavedJobs() {
  const response = await fetch(
    `${API_BASE_URL}/api/jobs/saved`
  );

  if (!response.ok) {
    throw new Error("Unable to fetch saved jobs.");
  }

  const data = await response.json();
  return data.jobs || [];
}


export async function updateApplicationStatus(jobId, status) {
  const response = await fetch(
    `${API_BASE_URL}/api/jobs/saved/${jobId}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Unable to update application status."
    );
  }

  return data;
}

