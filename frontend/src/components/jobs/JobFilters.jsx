
import { SlidersHorizontal, RotateCcw } from "lucide-react";

export default function JobFilters({
  experience,
  setExperience,
  employmentType,
  setEmploymentType,
  clearFilters,
}) {
  return (
    <div className="job-filters">
      <div className="job-filter-heading">
        <SlidersHorizontal size={18} />
        <span>Filters</span>
      </div>

      <div className="job-filter-group">
        <label htmlFor="experience-filter">Experience</label>

        <select
          id="experience-filter"
          value={experience}
          onChange={(event) => setExperience(event.target.value)}
        >
          <option value="All">All experience levels</option>
          <option value="Fresher">Fresher</option>
          <option value="0–1 years">0–1 years</option>
        </select>
      </div>

      <div className="job-filter-group">
        <label htmlFor="employment-filter">Employment type</label>

        <select
          id="employment-filter"
          value={employmentType}
          onChange={(event) => setEmploymentType(event.target.value)}
        >
          <option value="All">All employment types</option>
          <option value="Full-time">Full-time</option>
          <option value="Internship">Internship</option>
        </select>
      </div>

      <button
        type="button"
        className="job-filter-reset"
        onClick={clearFilters}
      >
        <RotateCcw size={15} />
        Reset filters
      </button>
    </div>
  );
}
