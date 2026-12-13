
import JobCard from "./JobCard";

export default function JobList({
  jobs,
  savedJobs,
  toggleSavedJob,
  loading,
  error,
}) {
  if (loading) {
    return (
      <div className="job-list-message">
        Loading available jobs...
      </div>
    );
  }

  if (error) {
    return (
      <div className="job-list-message job-list-error">
        {error}
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="job-list-message">
        <h3>No matching jobs found</h3>
        <p>Try changing your search keywords or filters.</p>
      </div>
    );
  }

  return (
    <section className="job-list">
      <div className="job-list-heading">
        <h2>Available opportunities</h2>
        <span>{jobs.length} jobs found</span>
      </div>

      <div className="job-list-grid">
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            isSaved={savedJobs.includes(job.id)}
            onToggleSave={toggleSavedJob}
          />
        ))}
      </div>
    </section>
  );
}
