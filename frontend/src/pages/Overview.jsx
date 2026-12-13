import { useNavigate } from "react-router-dom";
import { Pencil, Code2, UserRound, FileText, Upload } from "lucide-react";
import StatCard from "../components/dashboard/StatCard";

export default function Overview({ profile, resumes }) {
  const navigate = useNavigate();
  const fields = Object.entries(profile).filter(([key, value]) => key !== "experienceLevel" && String(value).trim()).length;
  const total = Object.keys(profile).length - 1;
  const strength = Math.round((fields / total) * 100);
  return <>
    <section className="welcome-section">
      <div><div className="eyebrow">YOUR CAREER, IN MOTION</div><h1>Welcome{profile.fullName ? `, ${profile.fullName.split(" ")[0]}` : " to APPLYX"}.</h1><p>Your job search workspace. Everything starts with your profile.</p></div>
      <button className="primary-button" onClick={() => navigate("/profile")}><Pencil size={17} /> Complete profile</button>
    </section>
    <section className="autopilot-banner"><div className="autopilot-left"><div className="autopilot-icon"><Code2 size={23} /></div><div><h3>APPLYX application workspace</h3><p>Set up your profile and resumes before connecting job applications.</p></div></div><span className="setup-label">SETUP</span></section>
    <section className="stats-grid">
      <StatCard label="Saved resumes" value={resumes.length} helper="Role-specific resumes" />
      <StatCard label="Profile completion" value={`${strength}%`} helper="Based on completed fields" />
      <StatCard label="Applications tracked" value="0" helper="No applications recorded yet" />
    </section>
    <section className="panel"><div className="panel-header"><div><h3>Get started with APPLYX</h3><p>Complete these essentials to prepare for job applications.</p></div></div>
      <div className="setup-list">
        <button onClick={() => navigate("/profile")}><UserRound size={20} /><span><strong>Complete your applicant profile</strong><small>Add your contact, education, skills and experience.</small></span><span className="setup-action">Open <Pencil size={14} /></span></button>
        <button onClick={() => navigate("/resumes")}><FileText size={20} /><span><strong>Upload your resumes</strong><small>Save different resumes for different job roles.</small></span><span className="setup-action">Open <Upload size={14} /></span></button>
      </div>
    </section>
  </>;
}
