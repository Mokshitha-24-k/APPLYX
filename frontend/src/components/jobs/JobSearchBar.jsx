
import { Search, MapPin, X } from "lucide-react";

export default function JobSearchBar({
  keyword,
  setKeyword,
  location,
  setLocation,
}) {
  function clearSearch() {
    setKeyword("");
    setLocation("");
  }

  return (
    <section className="job-search-bar">
      <div className="job-search-input">
        <Search size={19} className="job-search-icon" />

        <input
          type="text"
          placeholder="Job title, company or skill"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          aria-label="Search by job title, company or skill"
        />
      </div>

      <div className="job-search-divider" />

      <div className="job-search-input">
        <MapPin size={19} className="job-search-icon" />

        <input
          type="text"
          placeholder="City or remote"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          aria-label="Filter by location"
        />
      </div>

      {(keyword || location) && (
        <button
          type="button"
          className="job-search-clear"
          onClick={clearSearch}
          aria-label="Clear search"
          title="Clear search"
        >
          <X size={17} />
        </button>
      )}
    </section>
  );
}
