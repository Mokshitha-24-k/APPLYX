import { Save, UserRound, GraduationCap, Code2, MapPin } from "lucide-react";
import Field from "../components/common/Field";
import TextAreaField from "../components/common/TextAreaField";
import PageHeading from "../components/common/PageHeading";

function SectionTitle({ icon: Icon, title, description }) {
  return <div className="form-section-title"><Icon size={19} /><div><h3>{title}</h3><p>{description}</p></div></div>;
}

export default function MyProfile({ profile, updateProfile, notify }) {
  const field = (label, key, placeholder, type) => <Field key={key} label={label} value={profile[key]} onChange={(value) => updateProfile(key, value)} placeholder={placeholder} type={type} />;
  const area = (label, key, placeholder) => <TextAreaField key={key} label={label} value={profile[key]} onChange={(value) => updateProfile(key, value)} placeholder={placeholder} />;
  return <>
    <PageHeading eyebrow="APPLICANT INFORMATION" title="My Profile" description="Your information helps APPLYX prepare accurate job applications." action={<button className="primary-button" onClick={() => notify("Your profile is saved in this browser.")}><Save size={17} /> Save profile</button>} />
    <div className="panel profile-form">
      <SectionTitle icon={UserRound} title="Personal information" description="Your basic contact details." />
      <div className="form-grid">{field("Full name", "fullName", "Your full name")}{field("Email address", "email", "you@example.com", "email")}{field("Phone number", "phone", "+91 98765 43210")}{field("Current location", "location", "Hyderabad, India")}</div>
      <SectionTitle icon={GraduationCap} title="Education" description="Your academic background." />
      <div className="form-grid">{field("University / College", "university", "University name")}{field("Degree / Branch", "degree", "B.Tech Computer Science")}{field("Graduation year", "graduationYear", "2027")}{field("CGPA / Percentage", "cgpa", "9.1")}</div>
      <SectionTitle icon={Code2} title="Skills and experience" description="Information used to match you with opportunities." />
      <div className="form-grid">{area("Technical skills", "skills", "Java, Python, Docker, Kubernetes, AWS...")}{area("Experience / Internships", "experience", "Describe your internships and work experience...")}{area("Projects", "projects", "Project names, technologies and achievements...")}
        <label className="form-field"><span>Experience level</span><select value={profile.experienceLevel} onChange={(e) => updateProfile("experienceLevel", e.target.value)}><option>Fresher</option><option>Internship</option><option>0–1 years</option><option>1–2 years</option><option>2+ years</option></select></label>
      </div>
      <SectionTitle icon={MapPin} title="Job preferences and links" description="Tell us what opportunities you want." />
      <div className="form-grid">{field("Preferred job roles", "preferredRoles", "DevOps Engineer, Cloud Engineer...")}{field("Preferred locations", "preferredLocations", "Hyderabad, Bangalore, Remote...")}{field("LinkedIn profile", "linkedin", "https://linkedin.com/in/...")}{field("GitHub profile", "github", "https://github.com/...")}{field("Portfolio website", "portfolio", "https://...")}</div>
      <div className="form-actions"><span>Your changes are saved automatically in this browser.</span><button className="primary-button" onClick={() => notify("Your profile is saved in this browser.")}><Save size={16} /> Save profile</button></div>
    </div>
  </>;
}
