import './StatCard.css'

function StatCard({ icon, label, value, sublabel, accent }) {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ backgroundColor: `${accent}1A`, color: accent }}>
        {icon}
      </div>
      <div className="stat-body">
        <span className="stat-value">{value}</span>
        <span className="stat-label">{label}</span>
        {sublabel && <span className="stat-sublabel">{sublabel}</span>}
      </div>
    </div>
  )
}

export default StatCard