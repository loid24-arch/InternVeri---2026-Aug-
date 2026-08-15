import { useMemo, useState } from 'react'

const analytics = [
  { label: 'Total students', value: '1,248', note: '+128 this term' },
  { label: 'Total companies', value: '96', note: '+12 new partners' },
  { label: 'Total internships', value: '320', note: '+18 this month' },
  { label: 'Pending internships', value: '34', note: 'Needs review' },
  { label: 'Approved internships', value: '241', note: 'Stable throughput' },
  { label: 'Rejected internships', value: '18', note: 'Low count' },
  { label: 'Total applications', value: '4,860', note: '+390 this cycle' },
]

const verificationQueue = [
  {
    company: 'NexaWorks Pvt. Ltd.',
    internship: 'Frontend Developer Intern',
    location: 'Bengaluru, India',
    deadline: '20 Aug 2026',
    status: 'Pending',
  },
  {
    company: 'VectorLabs',
    internship: 'Data Science Intern',
    location: 'Remote • India',
    deadline: '18 Aug 2026',
    status: 'Approved',
  },
  {
    company: 'Asterio Health',
    internship: 'Research Intern',
    location: 'Pune, India',
    deadline: '17 Aug 2026',
    status: 'Rejected',
  },
]

const companyList = [
  { name: 'NexaWorks Pvt. Ltd.', profile: 'Product company', internships: 12, activity: 'High' },
  { name: 'VectorLabs', profile: 'AI startup', internships: 8, activity: 'Medium' },
  { name: 'Asterio Health', profile: 'Healthtech', internships: 6, activity: 'Low' },
]

const students = [
  { name: 'Ananya Singh', college: 'NIT Trichy', skills: 'React, Python, SQL', cgpa: '8.9', internships: '2', applications: '7' },
  { name: 'Rajat Mehta', college: 'VIT Vellore', skills: 'Node.js, Java, UI/UX', cgpa: '9.1', internships: '3', applications: '8' },
  { name: 'Sneha Kulkarni', college: 'Pune University', skills: 'Data Analytics, Power BI', cgpa: '8.7', internships: '1', applications: '5' },
]

const applications = [
  { student: 'Ananya Singh', company: 'NexaWorks', internship: 'Frontend Developer Intern', date: '12 Aug 2026', status: 'Applied' },
  { student: 'Rajat Mehta', company: 'VectorLabs', internship: 'Data Science Intern', date: '10 Aug 2026', status: 'Accepted' },
  { student: 'Sneha Kulkarni', company: 'Asterio Health', internship: 'Research Intern', date: '09 Aug 2026', status: 'Rejected' },
]

const projects = [
  {
    student: 'Ananya Singh',
    company: 'NexaWorks',
    internship: 'Frontend Developer Intern',
    project: 'Campus Feed Portal',
    status: 'Submitted',
  },
  {
    student: 'Rajat Mehta',
    company: 'VectorLabs',
    internship: 'Data Science Intern',
    project: 'Prediction Studio',
    status: 'Under Review',
  },
]

export default function TraningPlacementDashboard({ email, onLogout }) {
  const [activeTab, setActiveTab] = useState('Overview')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [modal, setModal] = useState(null)

  const tabs = ['Overview', 'Internship Verification', 'Companies', 'Students', 'Applications', 'Projects']

  const openModal = (type, data = null) => setModal({ type, data })
  const closeModal = () => setModal(null)

  const filteredVerificationQueue = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    return verificationQueue.filter((item) => {
      const matchesSearch = !term || `${item.company} ${item.internship} ${item.location}`.toLowerCase().includes(term)
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [searchTerm, statusFilter])

  const filteredCompanies = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    return companyList.filter((company) => {
      const matchesSearch = !term || `${company.name} ${company.profile}`.toLowerCase().includes(term)
      const matchesStatus = statusFilter === 'All' || company.activity === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [searchTerm, statusFilter])

  const filteredStudents = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    return students.filter((student) => {
      const matchesSearch = !term || `${student.name} ${student.college} ${student.skills}`.toLowerCase().includes(term)
      const matchesStatus = statusFilter === 'All' || student.cgpa >= statusFilter
      return matchesSearch && matchesStatus
    })
  }, [searchTerm, statusFilter])

  const filteredApplications = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    return applications.filter((item) => {
      const matchesSearch = !term || `${item.student} ${item.company} ${item.internship}`.toLowerCase().includes(term)
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [searchTerm, statusFilter])

  const filteredProjects = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    return projects.filter((project) => {
      const matchesSearch = !term || `${project.student} ${project.company} ${project.project}`.toLowerCase().includes(term)
      const matchesStatus = statusFilter === 'All' || project.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [searchTerm, statusFilter])

  const filteredContent = useMemo(() => {
    switch (activeTab) {
      case 'Internship Verification':
        return (
          <section className="panel applications-panel">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-title-icon">▣</span>
                Internship Verification
              </div>
              <button type="button" className="inline-action">Filter by status</button>
            </div>

            <div className="toolbar-row">
              <input
                type="text"
                className="toolbar-input"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search company, internship, or location"
                aria-label="Search internship verification"
              />
              <select
                className="toolbar-select"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter internship verification by status"
              >
                <option value="All">All statuses</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="table-list">
              {filteredVerificationQueue.map((item) => (
                <div key={`${item.company}-${item.internship}`} className="table-row">
                  <div>
                    <h4>{item.company}</h4>
                    <p>{item.internship}</p>
                  </div>
                  <div className="detail-meta">
                    <span>{item.location}</span>
                    <span>Deadline: {item.deadline}</span>
                  </div>
                  <span className={`status-badge ${item.status.toLowerCase()}`}>{item.status}</span>
                  <div className="row-actions">
                    <button type="button" onClick={() => openModal('review', item)}>Review</button>
                    <button type="button" onClick={() => openModal('decision', { ...item, action: 'Approve' })}>Approve</button>
                    <button type="button" onClick={() => openModal('decision', { ...item, action: 'Reject' })}>Reject</button>
                  </div>
                </div>
              ))}
              {filteredVerificationQueue.length === 0 && (
                <div className="empty-state">No internship records match the current filters.</div>
              )}
            </div>
          </section>
        )
      case 'Companies':
        return (
          <section className="panel info-panel">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-title-icon">◎</span>
                Companies
              </div>
            </div>

            <div className="toolbar-row">
              <input
                type="text"
                className="toolbar-input"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search company or profile"
                aria-label="Search companies"
              />
              <select
                className="toolbar-select"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter companies by activity"
              >
                <option value="All">All activity</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="stack-list">
              {filteredCompanies.map((company) => (
                <div key={company.name} className="mini-card">
                  <div>
                    <h4>{company.name}</h4>
                    <p>{company.profile}</p>
                  </div>
                  <div className="mini-meta">
                    <span>{company.internships} internships</span>
                    <strong>{company.activity} activity</strong>
                  </div>
                </div>
              ))}
              {filteredCompanies.length === 0 && (
                <div className="empty-state">No companies match the current filters.</div>
              )}
            </div>
          </section>
        )
      case 'Students':
        return (
          <section className="panel info-panel">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-title-icon">◌</span>
                Students
              </div>
              <button type="button" className="inline-action">Search</button>
            </div>

            <div className="toolbar-row">
              <input
                type="text"
                className="toolbar-input"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search student, college, or skill"
                aria-label="Search students"
              />
              <select
                className="toolbar-select"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter students by CGPA"
              >
                <option value="All">All CGPA</option>
                <option value="9">9.0+</option>
                <option value="8">8.0+</option>
              </select>
            </div>

            <div className="stack-list">
              {filteredStudents.map((student) => (
                <div key={student.name} className="mini-card">
                  <div>
                    <h4>{student.name}</h4>
                    <p>{student.college}</p>
                  </div>
                  <div className="mini-meta">
                    <span>Skills: {student.skills}</span>
                    <strong>CGPA: {student.cgpa}</strong>
                  </div>
                  <p className="subtle-text">Internships: {student.internships} • Applications: {student.applications}</p>
                </div>
              ))}
              {filteredStudents.length === 0 && (
                <div className="empty-state">No students match the current filters.</div>
              )}
            </div>
          </section>
        )
      case 'Applications':
        return (
          <section className="panel info-panel">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-title-icon">◭</span>
                Applications
              </div>
            </div>

            <div className="toolbar-row">
              <input
                type="text"
                className="toolbar-input"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search student, company, or internship"
                aria-label="Search applications"
              />
              <select
                className="toolbar-select"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter applications by status"
              >
                <option value="All">All statuses</option>
                <option value="Applied">Applied</option>
                <option value="Accepted">Accepted</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="stack-list">
              {filteredApplications.map((item) => (
                <div key={`${item.student}-${item.company}`} className="mini-card">
                  <div>
                    <h4>{item.student}</h4>
                    <p>{item.company} • {item.internship}</p>
                  </div>
                  <div className="mini-meta">
                    <span>{item.date}</span>
                    <strong className={`status-badge ${item.status.toLowerCase()}`}>{item.status}</strong>
                  </div>
                </div>
              ))}
              {filteredApplications.length === 0 && (
                <div className="empty-state">No applications match the current filters.</div>
              )}
            </div>
          </section>
        )
      case 'Projects':
        return (
          <section className="panel info-panel">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-title-icon">▤</span>
                Projects
              </div>
            </div>

            <div className="toolbar-row">
              <input
                type="text"
                className="toolbar-input"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search project title or student"
                aria-label="Search projects"
              />
              <select
                className="toolbar-select"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter projects by status"
              >
                <option value="All">All statuses</option>
                <option value="Submitted">Submitted</option>
                <option value="Under Review">Under Review</option>
              </select>
            </div>

            <div className="stack-list">
              {filteredProjects.map((item) => (
                <div key={item.project} className="mini-card project-card">
                  <div>
                    <h4>{item.student}</h4>
                    <p>{item.company} • {item.internship}</p>
                  </div>
                  <p className="project-description">{item.project}</p>
                  <div className="project-bottom">
                    <span className={`status-badge ${item.status.toLowerCase().replace(/\s+/g, '-')}`}>{item.status}</span>
                  </div>
                </div>
              ))}
              {filteredProjects.length === 0 && (
                <div className="empty-state">No projects match the current filters.</div>
              )}
            </div>
          </section>
        )
      default:
        return (
          <>
            <section className="dashboard-metrics">
              {analytics.map((item) => (
                <div key={item.label} className="metric-card panel">
                  <div className="metric-label">{item.label}</div>
                  <div className="metric-value">{item.value}</div>
                  <div className="metric-trend">{item.note}</div>
                </div>
              ))}
            </section>

            <section className="content-grid">
              <div className="panel info-panel">
                <div className="panel-header">
                  <div className="panel-title">
                    <span className="panel-title-icon">◎</span>
                    Companies
                  </div>
                </div>

                <div className="stack-list">
                  {companyList.map((company) => (
                    <div key={company.name} className="mini-card">
                      <div>
                        <h4>{company.name}</h4>
                        <p>{company.profile}</p>
                      </div>
                      <div className="mini-meta">
                        <span>{company.internships} internships</span>
                        <strong>{company.activity} activity</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="panel info-panel">
                <div className="panel-header">
                  <div className="panel-title">
                    <span className="panel-title-icon">◌</span>
                    Students
                  </div>
                  <button type="button" className="inline-action">Search</button>
                </div>

                <div className="stack-list">
                  {students.map((student) => (
                    <div key={student.name} className="mini-card">
                      <div>
                        <h4>{student.name}</h4>
                        <p>{student.college}</p>
                      </div>
                      <div className="mini-meta">
                        <span>Skills: {student.skills}</span>
                        <strong>CGPA: {student.cgpa}</strong>
                      </div>
                      <p className="subtle-text">Internships: {student.internships} • Applications: {student.applications}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )
    }
  }, [activeTab])

  return (
    <div className="student-dashboard-shell">
      <aside className="student-sidebar">
        <div className="sidebar-nav">
          <button type="button" className="nav-item active">
            <span className="nav-icon">◫</span>
            Dashboard
          </button>
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`nav-item ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              <span className="nav-icon">{tab === 'Overview' ? '◌' : tab === 'Internship Verification' ? '▣' : tab === 'Companies' ? '◎' : tab === 'Students' ? '◌' : tab === 'Applications' ? '◭' : '▤'}</span>
              {tab}
            </button>
          ))}
        </div>
      </aside>

      <main className="student-main">
        <section className="dashboard-top">
          <div className="welcome-card panel">
            <div className="section-label">TRAINING & PLACEMENT</div>
            <h1>Welcome back, {email || 'Placement Team'}.</h1>
            <p>
              Campus internship pipeline is active with 34 pending reviews and a strong approval rate across all partner companies.
            </p>

            <div className="readiness-row">
              <div className="score-ring" aria-label="Placement coverage 91 percent">
                <div className="score-ring-inner">91</div>
              </div>

              <div className="readiness-meta">
                <div className="score-title">Placement Coverage</div>
                <div className="score-rank">
                  <span className="score-rank-icon">◔</span>
                  Strong pipeline
                </div>
              </div>
            </div>
          </div>

          <div className="ai-card panel">
            <div className="ai-header">
              <span className="ai-badge">◌</span>
              <span>Placement Insights</span>
              <span className="panel-square">▢</span>
            </div>

            <p>
              Product and software internship demand remains the highest this month, and campus applications are trending upward.
            </p>

            <div className="suggestions">
              <button type="button" className="suggestion-pill">
                Review pending internships
                <span>→</span>
              </button>
              <button type="button" className="suggestion-pill">
                Filter by company
                <span>→</span>
              </button>
            </div>
          </div>
        </section>

        {filteredContent}

        {modal && (
          <div className="modal-backdrop" onClick={closeModal}>
            <div className="modal-card" onClick={(event) => event.stopPropagation()}>
              <div className="modal-header">
                <h3>
                  {modal.type === 'review' && 'Review Internship'}
                  {modal.type === 'decision' && `${modal.data?.action} Internship`}
                </h3>
                <button type="button" className="modal-close" onClick={closeModal}>×</button>
              </div>

              {modal.type === 'review' && (
                <div className="modal-form">
                  <p><strong>Company:</strong> {modal.data?.company}</p>
                  <p><strong>Internship:</strong> {modal.data?.internship}</p>
                  <p><strong>Location:</strong> {modal.data?.location}</p>
                  <p><strong>Deadline:</strong> {modal.data?.deadline}</p>
                  <label>
                    Review Notes
                    <textarea rows="4" defaultValue="This internship aligns with industry standards and has a clear learning scope for students." />
                  </label>
                  <div className="modal-actions">
                    <button type="button" className="secondary-button" onClick={closeModal}>Cancel</button>
                    <button type="button" className="primary-button" onClick={closeModal}>Submit review</button>
                  </div>
                </div>
              )}

              {modal.type === 'decision' && (
                <div className="modal-form">
                  <p>Confirm {modal.data?.action.toLowerCase()} for <strong>{modal.data?.company}</strong> - {modal.data?.internship}?</p>
                  <div className="modal-actions">
                    <button type="button" className="secondary-button" onClick={closeModal}>Cancel</button>
                    <button type="button" className="primary-button" onClick={closeModal}>Confirm</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="logout-row">
          <button type="button" onClick={onLogout} className="logout-button">
            Logout
          </button>
        </div>
      </main>
    </div>
  )
}
