import { ArrowDownUp, ChevronDown, Search } from 'lucide-react'

function ApplicationsTable({ applications, search, onSearchChange, status, onStatusChange }) {
  return (
    <section className="applications-panel" aria-labelledby="applications-heading">
      <div className="panel-heading">
        <div>
          <h2 id="applications-heading">Recent applications</h2>
          <p>A quick look at your latest opportunities.</p>
        </div>
        <a className="view-all-link" href="#my-applications">View all <span>→</span></a>
      </div>

      <div className="table-controls">
        <label className="search-field">
          <Search size={17} />
          <input
            type="search"
            placeholder="Search companies or roles..."
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label="Search companies or roles"
          />
        </label>
        <label className="filter-field">
          <select value={status} onChange={(event) => onStatusChange(event.target.value)} aria-label="Filter by application status">
            <option value="All">All statuses</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>
          <ChevronDown size={15} />
        </label>
      </div>

      <div className="table-scroll">
        <table className="applications-table">
          <thead>
            <tr>
              <th scope="col">Company <ArrowDownUp size={13} /></th>
              <th scope="col">Job role</th>
              <th scope="col">Applied date <ArrowDownUp size={13} /></th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((application) => (
              <tr key={application.id}>
                <td>
                  <div className="company-cell">
                    <span className={`company-logo ${application.brand}`}>{application.initials}</span>
                    <span className="company-name">{application.company}</span>
                  </div>
                </td>
                <td className="role-cell">{application.role}</td>
                <td className="date-cell">{application.date}</td>
                <td><span className={`status-badge status-${application.status.toLowerCase()}`}><span />{application.status}</span></td>
              </tr>
            ))}
            {applications.length === 0 && (
              <tr><td className="empty-state" colSpan="4">No applications match your search.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="table-footer"><span>Showing <strong>{applications.length}</strong> of 24 applications</span><span className="sample-note">Sample data</span></div>
    </section>
  )
}

export default ApplicationsTable
