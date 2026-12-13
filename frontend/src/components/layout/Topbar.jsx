import { Menu, Bell } from "lucide-react";
import { useLocation } from "react-router-dom";
import { NAV_ITEMS } from "../../utils/constants";

export default function Topbar({ profile, onMenuClick }) {
  const location = useLocation();
  const current = NAV_ITEMS.find((item) => item.path === location.pathname)?.name || "Workspace";
  return <header className="topbar">
    <button className="mobile-menu" onClick={onMenuClick} aria-label="Open menu"><Menu size={21} /></button>
    <div className="breadcrumb">Workspace <span>/</span> <strong>{current}</strong></div>
    <div className="topbar-right"><Bell size={19} /><div className="top-avatar">{profile.fullName ? profile.fullName[0].toUpperCase() : "A"}</div></div>
  </header>;
}
