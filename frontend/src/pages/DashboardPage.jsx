import { useMemo, useState } from 'react'
import {
  BriefcaseBusiness,
  Check,
  Clock3,
  FileText,
  X,
} from 'lucide-react'
import ApplicationsTable from '../components/ApplicationsTable'
import DashboardHeader from '../components/DashboardHeader'
import DashboardSidebar from '../components/DashboardSidebar'
import StatCard from '../components/StatCard'
import { applications } from '../data/applications'

const stats = [
  { label: 'Total Applications', value: '24', note: '12%', icon: BriefcaseBusiness, tone: 'blue' },
  { label: 'Applied', value: '14', note: '8%', icon: FileText, tone: 'violet' },
  { label: 'Interviews', value: '06', note: '18%', icon: Clock3, tone: 'amber' },
  { label: 'Selected', value: '03', note: '2', icon: Check, tone: 'green' },
  { label: 'Rejected', value: '01', note: '4%', icon: X, tone: 'rose' },
]

function DashboardPage() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const filteredApplications = useMemo(() => {
    const query = search.trim().toLowerCase()
    return applications.filter((application) => {
      const matchesSearch = !query
        || application.company.toLowerCase().includes(query)
        || application.role.toLowerCase().includes(query)
      const matchesStatus = status === 'All' || application.status === status
      return matchesSearch && matchesStatus
    })
  }, [search, status])

  return (
    <div className="app-shell" id="dashboard">
      <DashboardSidebar />
      <main className="main-area">
        <DashboardHeader />
        <div className="dashboard-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-dot" /> MONDAY, MAY 26, 2025</div>
              <h1>Good morning, Jordan <span className="wave">✦</span></h1>
              <p className="welcome-subtitle">Here&apos;s what&apos;s happening with your applications today.</p>
            </div>
            <button type="button" className="add-application-button"><span>+</span> Add application</button>
          </section>

          <section className="stats-grid" aria-label="Application statistics">
            {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
          </section>

          <ApplicationsTable
            applications={filteredApplications}
            search={search}
            onSearchChange={setSearch}
            status={status}
            onStatusChange={setStatus}
          />

          <footer className="dashboard-footer"><span>Stay focused. Your next opportunity is closer than you think.</span><span>Made for your next big thing <span className="footer-sparkle">✳</span></span></footer>
        </div>
      </main>
    </div>
  )
}

export default DashboardPage
