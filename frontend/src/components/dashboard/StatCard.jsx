export default function StatCard({ label, value, helper }) {
  return <div className="stat-card"><span>{label}</span><h2>{value}</h2><small>{helper}</small></div>;
}
