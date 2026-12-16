import { ArrowUpRight } from 'lucide-react'

function StatCard({ label, value, note, icon: Icon, tone }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={19} strokeWidth={1.9} /></div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-note"><span className="stat-trend"><ArrowUpRight size={13} /> {note}</span><span>vs. last month</span></div>
    </article>
  )
}

export default StatCard
