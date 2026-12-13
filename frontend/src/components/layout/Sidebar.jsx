import { NavLink } from "react-router-dom";
import { LayoutDashboard, Search, BriefcaseBusiness, FileText, Settings, UserRound, X } from "lucide-react";
import { NAV_ITEMS } from "../../utils/constants";

const icons = { dashboard: LayoutDashboard, search: Search, applications: BriefcaseBusiness, resumes: FileText, profile: UserRound, settings: Settings };

export default function Sidebar({ profile, open, onClose }) {
  return (
    <>
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">A</div><span>APPLY<span className="brand-x">X</span></span>
          <button className="mobile-close" onClick={onClose} aria-label="Close menu"><X size={19} /></button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav>
          {NAV_ITEMS.map((item) => {
            const Icon = icons[item.icon];
            return <NavLink key={item.path} to={item.path} end={item.path === "/"} className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`} onClick={onClose}>
              <Icon size={18} /><span>{item.name}</span>
            </NavLink>;
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><strong>One profile. Multiple opportunities.</strong><p>Keep your applicant information ready in one place.</p></div>
          <div className="profile">
            <div className="avatar">{profile.fullName ? profile.fullName[0].toUpperCase() : "A"}</div>
            <div><strong>{profile.fullName || "Your Profile"}</strong><span>{profile.experienceLevel}</span></div>
          </div>
        </div>
      </aside>
      {open && <div className="mobile-overlay" onClick={onClose} />}
    </>
  );
}
