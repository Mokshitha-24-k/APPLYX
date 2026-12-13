
import { useState } from "react";
import {
  Upload,
  FileText,
  File,
  Download,
  Pencil,
  Trash2,
  CheckCircle2,
} from "lucide-react";

import PageHeading from "../components/common/PageHeading";
import { RESUME_ROLES } from "../utils/constants";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export default function MyResumes({
  resumes,
  addResume,
  removeResume,
  changeResumeRole,
  notify,
}) {
  const [role, setRole] = useState(RESUME_ROLES[0]);
  const [editingId, setEditingId] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const uploadFiles = async (event) => {
    const files = Array.from(event.target.files || []);

    for (const file of files) {
      const valid = /\.(pdf|doc|docx)$/i.test(file.name);

      if (!valid) {
        notify("Please upload a PDF, DOC or DOCX file.");
        continue;
      }

      if (file.size > 2 * 1024 * 1024) {
        notify(`${file.name} is larger than 2 MB.`);
        continue;
      }

      try {
        let extractedAnalysis = null;

        // Send PDF to the backend for resume extraction.
        if (file.name.toLowerCase().endsWith(".pdf")) {
          setUploading(true);

          const formData = new FormData();
          formData.append("file", file);

          const response = await fetch(
            `${API_BASE_URL}/api/profile/resume`,
            {
              method: "POST",
              body: formData,
            }
          );

          const result = await response.json();

          if (!response.ok) {
            throw new Error(
              result.detail || "Resume analysis failed."
            );
          }

          extractedAnalysis = result.analysis;
          setAnalysis(result.analysis);
        }

        // Preserve the existing browser resume storage.
        const content = await new Promise((resolve, reject) => {
          const reader = new FileReader();

          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(
            new Error(`Could not read ${file.name}.`)
          );

          reader.readAsDataURL(file);
        });

        addResume({
          id: crypto.randomUUID(),
          name: file.name,
          role,
          type: file.type || "application/octet-stream",
          size: file.size,
          content,
          uploadedAt: new Date().toLocaleDateString(),
        });

        if (extractedAnalysis) {
          notify(
            `${file.name} uploaded. ${extractedAnalysis.skills.length} skills extracted.`
          );
        } else {
          notify(
            `${file.name} uploaded. PDF analysis is available for PDF files.`
          );
        }
      } catch (error) {
        notify(error.message || `Could not upload ${file.name}.`);
      } finally {
        setUploading(false);
      }
    }

    event.target.value = "";
  };

  const download = (resume) => {
    const link = document.createElement("a");
    link.href = resume.content;
    link.download = resume.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <>
      <PageHeading
        eyebrow="DOCUMENT MANAGEMENT"
        title="My Resumes"
        description="Keep separate resumes for different job roles."
      />

      <div className="panel upload-panel">
        <div className="upload-icon">
          <Upload size={25} />
        </div>

        <h3>Upload a resume</h3>

        <p>
          Choose a PDF or DOCX file. Maximum file size: 2 MB per file.
          PDF resumes are automatically analyzed.
        </p>

        <label className="form-field upload-role">
          <span>Which role is this resume for?</span>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            {RESUME_ROLES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>

        <label
          className="primary-button upload-button"
          style={{
            opacity: uploading ? 0.6 : 1,
            pointerEvents: uploading ? "none" : "auto",
          }}
        >
          <Upload size={17} />
          {uploading ? "Analyzing resume..." : "Choose resume"}

          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={uploadFiles}
            hidden
            multiple
            disabled={uploading}
          />
        </label>
      </div>

      {analysis && (
        <section className="panel" style={{ marginTop: "20px" }}>
          <div className="panel-header">
            <div>
              <h3>
                <CheckCircle2
                  size={18}
                  style={{
                    display: "inline",
                    verticalAlign: "middle",
                    marginRight: "8px",
                  }}
                />
                Resume analysis complete
              </h3>
              <p>{analysis.file_name}</p>
            </div>
          </div>

          <div style={{ marginBottom: "16px" }}>
            <strong>Skills extracted</strong>
            <p>
              {analysis.skills.length
                ? analysis.skills.join(" · ")
                : "No recognized skills found."}
            </p>
          </div>

          <div style={{ marginBottom: "16px" }}>
            <strong>Certifications</strong>
            <p>
              {analysis.certifications.length
                ? analysis.certifications.join(" · ")
                : "No recognized certifications found."}
            </p>
          </div>

          <div>
            <strong>Project-related lines found</strong>
            {analysis.projects.length ? (
              <ul>
                {analysis.projects.map((project, index) => (
                  <li key={index}>{project}</li>
                ))}
              </ul>
            ) : (
              <p>No project-related lines found.</p>
            )}
          </div>
        </section>
      )}

      <section className="panel resume-list-panel">
        <div className="panel-header">
          <div>
            <h3>Saved resumes ({resumes.length})</h3>
            <p>
              Choose the relevant resume for each application.
            </p>
          </div>
        </div>

        {resumes.length === 0 ? (
          <div className="empty-state">
            <File size={34} />
            <strong>No resumes uploaded yet</strong>
            <span>Upload your first resume to get started.</span>
          </div>
        ) : (
          <div className="resume-list">
            {resumes.map((resume) => (
              <div className="resume-row" key={resume.id}>
                <div className="resume-file-icon">
                  <FileText size={22} />
                </div>

                <div className="resume-info">
                  <strong>{resume.name}</strong>

                  {editingId === resume.id ? (
                    <select
                      value={resume.role}
                      onChange={(e) => {
                        changeResumeRole(
                          resume.id,
                          e.target.value
                        );
                        setEditingId(null);
                        notify("Resume role updated.");
                      }}
                    >
                      {RESUME_ROLES.map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                  ) : (
                    <span>
                      {resume.role} · Uploaded {resume.uploadedAt}
                    </span>
                  )}

                  <small>
                    {(resume.size / 1024).toFixed(0)} KB
                  </small>
                </div>

                <div className="resume-actions">
                  <button
                    title="Download"
                    onClick={() => download(resume)}
                  >
                    <Download size={17} />
                  </button>

                  <button
                    title="Change role"
                    onClick={() =>
                      setEditingId(
                        editingId === resume.id ? null : resume.id
                      )
                    }
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    title="Delete"
                    onClick={() => {
                      if (
                        window.confirm(
                          "Are you sure you want to delete this resume?"
                        )
                      ) {
                        removeResume(resume.id);
                        notify("Resume deleted.");
                      }
                    }}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
