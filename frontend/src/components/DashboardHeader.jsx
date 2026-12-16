import { Bell, ChevronDown, Search } from 'lucide-react'

function DashboardHeader() {
  return (
    <header className="topbar">
      <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>Dashboard</strong></div>
      <div className="topbar-actions">
        <button className="icon-button topbar-search" type="button" aria-label="Search">
          <Search size={19} />
        </button>
        <button className="icon-button notification-button" type="button" aria-label="Notifications">
          <Bell size={19} />
          <span className="notification-dot" />
        </button>
        <button className="topbar-profile" type="button">
          <span className="avatar avatar-topbar">JD</span>
          <span className="topbar-profile-name">Jordan Davis</span>
          <ChevronDown size={16} />
        </button>
      </div>
    </header>
  )
}

export default DashboardHeader
