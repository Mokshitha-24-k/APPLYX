
import { useEffect, useMemo, useState } from "react";
import { fetchJobs, saveJob } from "../services/jobService";

export default function useJobSearch() {
  const [jobs, setJobs] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [experience, setExperience] = useState("All");
  const [employmentType, setEmploymentType] = useState("All");
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  
  useEffect(() => {
    let active = true;

    if (keyword.trim().length < 2) {
      setJobs([]);
      setLoading(false);
      setError("");
      return;
    }

    setLoading(true);
    setError("");

    const timer = setTimeout(async () => {
      try {
        const results = await fetchJobs({
          keyword,
          location,
        });

        if (active) {
          setJobs(results);
        }
      } catch (err) {
        if (active) {
          setJobs([]);
          setError(err.message || "Unable to load jobs.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }, 500);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [keyword, location]);

  // Apply filters only when the provider supplies those fields.
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesExperience =
        experience === "All" ||
        job.experience === experience;

      const matchesEmploymentType =
        employmentType === "All" ||
        job.employment_type === employmentType;

      return matchesExperience && matchesEmploymentType;
    });
  }, [jobs, experience, employmentType]);

  async function toggleSavedJob(jobId) {
  if (savedJobs.includes(jobId)) {
    return;
  }

  const selectedJob = jobs.find(
    (job) => job.id === jobId
  );

  if (!selectedJob) return;

  try {
    await saveJob(selectedJob);

    setSavedJobs((current) =>
      current.includes(jobId)
        ? current
        : [...current, jobId]
    );
  } catch (err) {
    console.error("Failed to save job:", err);
    setError(err.message || "Unable to save job.");
  }
}

  function clearFilters() {
    setKeyword("");
    setLocation("");
    setExperience("All");
    setEmploymentType("All");
  }

  return {
    jobs,
    filteredJobs,
    keyword,
    setKeyword,
    location,
    setLocation,
    experience,
    setExperience,
    employmentType,
    setEmploymentType,
    savedJobs,
    toggleSavedJob,
    clearFilters,
    loading,
    error,
  };
}
