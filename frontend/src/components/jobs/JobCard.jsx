
import {
  Bookmark,
  MapPin,
  BriefcaseBusiness,
  Clock3,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from "lucide-react";

export default function JobCard({ job, isSaved, onToggleSave }) {
  const matchScore = job.match_score ?? 0;

  return (
    <article className="job-card">
      <div className="job-card-header">
        <div className="job-company-info">
          <div className="job-company-logo">
            {job.company?.charAt(0)?.toUpperCase() || "J"}
          </div>

          <div>
            <h3>{job.title}</h3>
            <p className="job-company-name">{job.company}</p>
          </div>
        </div>

        <button
          type="button"
          className={`job-save-button ${isSaved ? "saved" : ""}`}
          onClick={() => onToggleSave(job.id)}
          aria-label={isSaved ? "Unsave job" : "Save job"}
          title={isSaved ? "Unsave job" : "Save job"}
        >
          <Bookmark size={19} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>

      {/* Job Match Score */}
      <div className="job-match-section">
        <div className="job-match-heading">
          <span>
            <Sparkles size={16} />
            APPLYX Match
          </span>
          <strong>{matchScore}%</strong>
        </div>

        <div className="job-match-track">
          <div
            className="job-match-fill"
            style={{ width: `${matchScore}%` }}
          />
        </div>

        {job.match_reasons?.length > 0 && (
          <div className="job-match-reasons">
            {job.match_reasons.map((reason, index) => (
              <span key={index}>
                <CheckCircle2 size={14} />
                {reason}
              </span>
            ))}
          </div>
        )}

        {job.matched_skills?.length > 0 && (
          <div className="job-matched-skills">
            <strong>Matching skills:</strong>
            {job.matched_skills.join(", ")}
          </div>
        )}
      </div>

      <div className="job-card-details">
        <span>
          <MapPin size={15} />
          {job.location}
        </span>

        <span>
          <BriefcaseBusiness size={15} />
          {job.employmentType}
        </span>

        <span>
          <Clock3 size={15} />
          {job.experience}
        </span>
      </div>

      {job.experience_unverified && (
        <div className="job-experience-warning">
          <AlertCircle size={15} />
          Experience requirement not verified. Check the full listing.
        </div>
      )}

      <div className="job-card-salary">
        {job.salary || "Salary not disclosed"}
      </div>

      <div className="job-skills">
        {(job.skills || []).map((skill) => (
          <span key={skill} className="job-skill-tag">
            {skill}
          </span>
        ))}
      </div>

      <div className="job-card-footer">
        <span className="job-posted-date">
          Posted {job.postedAt}
        </span>

        {job.applyUrl ? (
          <a
            href={job.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="job-apply-button"
          >
            View & Apply
            <ExternalLink size={15} />
          </a>
        ) : (
          <button
            type="button"
            className="job-apply-button"
            disabled
            title="Application link is not available"
          >
            Apply unavailable
          </button>
        )}
      </div>
    </article>
  );
}
