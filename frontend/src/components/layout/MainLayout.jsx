import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function MainLayout({ profile }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="app-shell">
    <Sidebar profile={profile} open={menuOpen} onClose={() => setMenuOpen(false)} />
    <main className="main-content">
      <Topbar profile={profile} onMenuClick={() => setMenuOpen(true)} />
      <div className="page-container">
        <Outlet />
        <footer className="footer"><span>© 2026 APPLYX</span><span>Your career, in motion.</span></footer>
      </div>
    </main>
  </div>;
}
