import {
  BarChart3,
  BriefcaseBusiness,
  LayoutDashboard,
  LogOut,
  Plus,
  Settings,
} from 'lucide-react'

const navigation = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true },
  { label: 'My Applications', icon: BriefcaseBusiness },
  { label: 'Add Application', icon: Plus },
  { label: 'Analytics', icon: BarChart3 },
  { label: 'Settings', icon: Settings },
]

function DashboardSidebar() {
  return (
    <aside className="sidebar">
      <a className="brand" href="#dashboard" aria-label="CareerTrack home">
        <span className="brand-mark">C</span>
        <span className="brand-name">careertrack<span>.</span></span>
      </a>

      <div className="workspace-label">WORKSPACE</div>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigation.map(({ label, icon: Icon, active }) => (
          <a
            className={`nav-link${active ? ' active' : ''}`}
            href={active ? '#dashboard' : `#${label.toLowerCase().replaceAll(' ', '-')}`}
            key={label}
            aria-current={active ? 'page' : undefined}
          >
            <Icon size={18} strokeWidth={1.8} />
            <span>{label}</span>
            {label === 'My Applications' && <span className="nav-count">24</span>}
          </a>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-tip">
          <span className="tip-icon"><BarChart3 size={17} /></span>
          <p>Keep your momentum going.</p>
          <span>Small steps lead to big opportunities.</span>
          <div className="tip-progress"><span /></div>
          <div className="tip-progress-label"><span>Weekly goal</span><strong>4 of 5</strong></div>
        </div>
        <a className="nav-link logout-link" href="#logout">
          <LogOut size={18} strokeWidth={1.8} />
          <span>Logout</span>
        </a>
        <div className="sidebar-profile">
          <div className="avatar avatar-sidebar">JD</div>
          <div className="profile-copy">
            <strong>Jordan Davis</strong>
            <span>Student account</span>
          </div>
          <span className="online-indicator" />
        </div>
      </div>
    </aside>
  )
}

export default DashboardSidebar
