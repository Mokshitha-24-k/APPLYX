
import { useEffect, useState } from "react";
import {
  fetchSavedJobs,
  updateApplicationStatus,
} from "../services/jobService";

const STATUSES = [
  "Saved",
  "Applied",
  "Interview",
  "Rejected",
  "Offer",
];

export default function Applications() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadJobs() {
      try {
        const data = await fetchSavedJobs();
        setJobs(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadJobs();
  }, []);

  async function handleStatusChange(jobId, status) {
    try {
      await updateApplicationStatus(jobId, status);

      setJobs((current) =>
        current.map((job) =>
          job.id === jobId ? { ...job, status } : job
        )
      );
    } catch (err) {
      setError(err.message || "Status update failed.");
    }
  }

  if (loading) return <p>Loading applications...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "24px" }}>
      <h1>My Applications</h1>
      <p>Track and manage your job applications.</p>

      {jobs.length === 0 ? (
        <p>No saved jobs yet. Explore Find Jobs to get started.</p>
      ) : (
        <div style={{ display: "grid", gap: "16px" }}>
          {jobs.map((job) => (
            <div
              key={job.id}
              style={{
                padding: "18px",
                border: "1px solid #ddd",
                borderRadius: "10px",
              }}
            >
              <h3>{job.title}</h3>
              <p>{job.company} · {job.location}</p>
              <p>{job.salary || "Salary not disclosed"}</p>

              <label>
                Application status:{" "}
                <select
                  value={job.status || "Saved"}
                  onChange={(event) =>
                    handleStatusChange(
                      job.id,
                      event.target.value
                    )
                  }
                >
                  {STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>

              {job.apply_url && (
                <p>
                  <a
                    href={job.apply_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Continue to application ↗
                  </a>
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
