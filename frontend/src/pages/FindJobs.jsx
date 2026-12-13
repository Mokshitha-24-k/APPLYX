
import useJobSearch from "../hooks/useJobSearch";

import JobSearchBar from "../components/jobs/JobSearchBar";
import JobFilters from "../components/jobs/JobFilters";
import JobList from "../components/jobs/JobList";

import "../styles/find-jobs.css";

export default function FindJobs() {
  const {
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
  } = useJobSearch();

  return (
    <main className="find-jobs-page">
      <header className="find-jobs-header">
        <div>
          <span className="find-jobs-eyebrow">
            OPPORTUNITY DISCOVERY
          </span>

          <h1>Find your next opportunity</h1>

          <p>
            Discover opportunities that match your skills,
            experience and career goals.
          </p>
        </div>
      </header>

      <JobSearchBar
        keyword={keyword}
        setKeyword={setKeyword}
        location={location}
        setLocation={setLocation}
      />

      <JobFilters
        experience={experience}
        setExperience={setExperience}
        employmentType={employmentType}
        setEmploymentType={setEmploymentType}
        clearFilters={clearFilters}
      />

      <JobList
        jobs={filteredJobs}
        savedJobs={savedJobs}
        toggleSavedJob={toggleSavedJob}
        loading={loading}
        error={error}
      />
    </main>
  );
}
