import { useEffect, useMemo, useState } from 'react'
import {
  BriefcaseBusiness,
  Check,
  Clock3,
  FileText,
  X,
} from 'lucide-react'
import AddApplicationForm from '../components/AddApplicationForm'
import ApplicationsTable from '../components/ApplicationsTable'
import DashboardHeader from '../components/DashboardHeader'
import DashboardSidebar from '../components/DashboardSidebar'
import StatCard from '../components/StatCard'
import { createApplication, getApplications } from '../api'

const statCards = [
  { label: 'Total Applications', status: null, icon: BriefcaseBusiness, tone: 'blue' },
  { label: 'Applied', status: 'Applied', icon: FileText, tone: 'violet' },
  { label: 'Interviews', status: 'Interview', icon: Clock3, tone: 'amber' },
  { label: 'Selected', status: 'Selected', icon: Check, tone: 'green' },
  { label: 'Rejected', status: 'Rejected', icon: X, tone: 'rose' },
]

// Convert a MongoDB record into the shape the table expects
function toTableRow(record) {
  return {
    id: record._id,
    company: record.company,
    initials: record.company.charAt(0).toUpperCase(),
    brand: record.company.toLowerCase(),
    role: record.role,
    date: new Date(record.appliedDate).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    }),
    status: record.status,
  }
}

function DashboardPage() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    getApplications()
      .then((records) => setApplications(records.map(toTableRow)))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  async function handleSave(application) {
    await createApplication(application)
    const records = await getApplications()
    setApplications(records.map(toTableRow))
    setShowForm(false)
  }

  const stats = statCards.map((card) => ({
    ...card,
    value: card.status
      ? applications.filter((item) => item.status === card.status).length
      : applications.length,
  }))

  const filteredApplications = useMemo(() => {
    const query = search.trim().toLowerCase()
    return applications.filter((application) => {
      const matchesSearch = !query
        || application.company.toLowerCase().includes(query)
        || application.role.toLowerCase().includes(query)
      const matchesStatus = status === 'All' || application.status === status
      return matchesSearch && matchesStatus
    })
  }, [applications, search, status])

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
            <button type="button" className="add-application-button" onClick={() => setShowForm(true)}><span>+</span> Add application</button>
          </section>

          {showForm && <AddApplicationForm onSave={handleSave} onCancel={() => setShowForm(false)} />}

          <section className="stats-grid" aria-label="Application statistics">
            {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
          </section>

          {loading && <p role="status">Loading applications...</p>}
          {error && <p role="alert">Could not load applications: {error}</p>}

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