export const STORAGE_KEY = "applyx-data";

export const EMPTY_PROFILE = {
  fullName: "", email: "", phone: "", location: "", university: "",
  degree: "", graduationYear: "", cgpa: "", skills: "", experience: "",
  projects: "", linkedin: "", github: "", portfolio: "", preferredRoles: "",
  preferredLocations: "", experienceLevel: "Fresher",
};

export const NAV_ITEMS = [
  { name: "Overview", path: "/", icon: "dashboard" },
  { name: "Find Jobs", path: "/jobs", icon: "search" },
  { name: "Applications", path: "/applications", icon: "applications" },
  { name: "My Resumes", path: "/resumes", icon: "resumes" },
  { name: "My Profile", path: "/profile", icon: "profile" },
  { name: "Settings", path: "/settings", icon: "settings" },
];

export const RESUME_ROLES = [
  "DevOps Engineer", "Software Developer", "Cloud Engineer",
  "Data Scientist", "Machine Learning Engineer", "General",
];
