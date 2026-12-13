import { Search, BriefcaseBusiness, Settings } from "lucide-react";
const icons = { jobs: Search, applications: BriefcaseBusiness, settings: Settings };
export default function PlaceholderPage({ type }) {
  const content = {
    jobs: ["Find Jobs", "Job discovery and filtering will be connected to real job sources in the next stage."],
    applications: ["Applications", "Your submitted applications and their statuses will appear here once the application workflow is connected."],
    settings: ["Settings", "Account and automation settings will be added when the backend is connected."],
  }[type];
  const Icon = icons[type];
  return <section className="panel coming-panel"><div className="upload-icon"><Icon size={25} /></div><h2>{content[0]}</h2><p>{content[1]}</p><span className="setup-label">NEXT DEVELOPMENT STAGE</span></section>;
}
