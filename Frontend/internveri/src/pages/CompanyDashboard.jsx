import { useMemo, useState } from 'react'

const companyProfile = {
  name: 'NexaWorks Pvt. Ltd.',
  email: 'careers@nexaworks.com',
  phone: '+91 98765 43210',
  website: 'https://nexaworks.com',
  industry: 'Software & Product Engineering',
  location: 'Bengaluru, India',
  description:
    'We build scalable digital products and internship experiences that help emerging engineers grow through hands-on challenge-driven work.',
}

const metrics = [
  { label: 'Total internships posted', value: '24', trend: '+6 this month' },
  { label: 'Pending', value: '5', trend: 'Needs review' },
  { label: 'Approved', value: '14', trend: '+3 this week' },
  { label: 'Rejected', value: '2', trend: 'Low risk' },
  { label: 'Total applications', value: '486', trend: '+42 vs last week' },
  { label: 'Accepted applicants', value: '41', trend: 'Strong hiring flow' },
]

const recentApplications = [
  {
    student: 'Aarav S.',
    internship: 'Frontend Developer Intern',
    date: '12 Aug 2026',
    status: 'Under Review',
  },
  {
    student: 'Meera K.',
    internship: 'Product Analyst Intern',
    date: '11 Aug 2026',
    status: 'Accepted',
  },
  {
    student: 'Rohan P.',
    internship: 'Data Engineering Intern',
    date: '10 Aug 2026',
    status: 'Rejected',
  },
  {
    student: 'Sanya M.',
    internship: 'UI/UX Intern',
    date: '09 Aug 2026',
    status: 'Shortlisted',
  },
]

const internships = [
  { title: 'Frontend Developer Intern', location: 'Hybrid • Bengaluru', status: 'Approved', applicants: 32 },
  { title: 'Data Analyst Intern', location: 'Remote • India', status: 'Pending', applicants: 18 },
  { title: 'Product Management Intern', location: 'On-site • Pune', status: 'Rejected', applicants: 9 },
  { title: 'Cybersecurity Intern', location: 'Hybrid • Hyderabad', status: 'Approved', applicants: 27 },
]

const applicants = [
  {
    name: 'Ishita N.',
    role: 'Frontend Developer Intern',
    skills: 'React, JavaScript, CSS',
    resume: 'Available',
    github: 'github.com/ishita',
    linkedin: 'linkedin.com/in/ishita',
    status: 'Pending',
  },
  {
    name: 'Harsh V.',
    role: 'Data Analyst Intern',
    skills: 'SQL, Python, Tableau',
    resume: 'Available',
    github: 'github.com/harsh',
    linkedin: 'linkedin.com/in/harsh',
    status: 'Accepted',
  },
  {
    name: 'Nandini R.',
    role: 'Product Management Intern',
    skills: 'Research, Product Strategy, Excel',
    resume: 'Available',
    github: 'github.com/nandini',
    linkedin: 'linkedin.com/in/nandini',
    status: 'Rejected',
  },
]

const projects = [
  {
    student: 'Kavya T.',
    title: 'Smart Hiring Analytics Dashboard',
    description: 'Built a dashboard for tracking hiring funnel and candidate response trends.',
    github: 'github.com/kavya/analytics-dashboard',
    demo: 'demo.kavya/analytics-dashboard',
    report: 'Uploaded',
    status: 'Pending Review',
  },
  {
    student: 'Aditya L.',
    title: 'AI Resume Matcher',
    description: 'Built an AI-powered resume matching system with scorecards and recommendations.',
    github: 'github.com/aditya/resume-matcher',
    demo: 'demo.aditya/resume-matcher',
    report: 'Uploaded',
    status: 'Approved',
  },
]

export default function CompanyDashboard({ email, onLogout }) {
  const [activeTab, setActiveTab] = useState('Overview')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [modal, setModal] = useState(null)

  const tabs = ['Overview', 'Internships', 'Applications', 'Projects', 'Profile']

  const openModal = (type, data = null) => setModal({ type, data })
  const closeModal = () => setModal(null)

  const filteredInternships = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    return internships.filter((internship) => {
      const matchesSearch = !term || `${internship.title} ${internship.location}`.toLowerCase().includes(term)
      const matchesStatus = statusFilter === 'All' || internship.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [searchTerm, statusFilter])

  const filteredApplicants = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    return applicants.filter((applicant) => {
      const matchesSearch = !term || `${applicant.name} ${applicant.role} ${applicant.skills}`.toLowerCase().includes(term)
      const matchesStatus = statusFilter === 'All' || applicant.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [searchTerm, statusFilter])

  const filteredProjects = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    return projects.filter((project) => {
      const matchesSearch = !term || `${project.student} ${project.title} ${project.description}`.toLowerCase().includes(term)
      const matchesStatus = statusFilter === 'All' || project.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [searchTerm, statusFilter])

  const filteredContent = useMemo(() => {
    switch (activeTab) {
      case 'Internships':
        return (
          <section className="panel applications-panel">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-title-icon">▤</span>
                Internship Management
              </div>
              <div className="inline-actions">
                <button type="button" className="inline-action">Post internship</button>
                <button type="button" className="inline-action">View my internships</button>
              </div>
            </div>

            <div className="toolbar-row">
              <input
                type="text"
                className="toolbar-input"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search internship or location"
                aria-label="Search internships"
              />
              <select
                className="toolbar-select"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter internships by status"
              >
                <option value="All">All statuses</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="table-list">
              {filteredInternships.map((internship) => (
                <div key={internship.title} className="table-row">
                  <div>
                    <h4>{internship.title}</h4>
                    <p>{internship.location}</p>
                  </div>
                  <div className="detail-meta">{internship.applicants} applicants</div>
                  <span className={`status-badge ${internship.status.toLowerCase()}`}>{internship.status}</span>
                  <div className="row-actions">
                    <button type="button">Edit</button>
                    <button type="button">Delete</button>
                    <button type="button">Details</button>
                  </div>
                </div>
              ))}
              {filteredInternships.length === 0 && (
                <div className="empty-state">No internships match the current filters.</div>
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
                Applicants
              </div>
            </div>

            <div className="toolbar-row">
              <input
                type="text"
                className="toolbar-input"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search applicant or skill"
                aria-label="Search applicants"
              />
              <select
                className="toolbar-select"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter applicants by status"
              >
                <option value="All">All statuses</option>
                <option value="Pending">Pending</option>
                <option value="Accepted">Accepted</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="stack-list">
              {filteredApplicants.map((applicant) => (
                <div key={applicant.name} className="application-card compact-card">
                  <div className="application-head">
                    <div>
                      <h4>{applicant.name}</h4>
                      <p>{applicant.role}</p>
                    </div>
                    <span className={`status-badge ${applicant.status.toLowerCase()}`}>{applicant.status}</span>
                  </div>

                  <ul className="detail-list">
                    <li><strong>Skills:</strong> {applicant.skills}</li>
                    <li><strong>Resume:</strong> {applicant.resume}</li>
                    <li><strong>GitHub:</strong> {applicant.github}</li>
                    <li><strong>LinkedIn:</strong> {applicant.linkedin}</li>
                  </ul>

                  <div className="row-actions">
                    <button type="button" onClick={() => openModal('decision', { ...applicant, action: 'Accept' })}>Accept</button>
                    <button type="button" onClick={() => openModal('decision', { ...applicant, action: 'Reject' })}>Reject</button>
                  </div>
                </div>
              ))}
              {filteredApplicants.length === 0 && (
                <div className="empty-state">No applicants match the current filters.</div>
              )}
            </div>
          </section>
        )
      case 'Projects':
        return (
          <section className="panel info-panel">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-title-icon">▣</span>
                Project Verification
              </div>
            </div>

            <div className="toolbar-row">
              <input
                type="text"
                className="toolbar-input"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search project or student"
                aria-label="Search projects"
              />
              <select
                className="toolbar-select"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter projects by status"
              >
                <option value="All">All statuses</option>
                <option value="Pending Review">Pending Review</option>
                <option value="Approved">Approved</option>
              </select>
            </div>

            <div className="stack-list">
              {filteredProjects.map((project) => (
                <div key={project.title} className="mini-card project-card">
                  <div>
                    <h4>{project.student}</h4>
                    <p>{project.title}</p>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <ul className="detail-list compact-list">
                    <li><strong>GitHub:</strong> {project.github}</li>
                    <li><strong>Demo:</strong> {project.demo}</li>
                    <li><strong>Report:</strong> {project.report}</li>
                  </ul>
                  <div className="project-bottom">
                    <span className={`status-badge ${project.status.toLowerCase().replace(/\s+/g, '-')}`}>
                      {project.status}
                    </span>
                    <div className="row-actions">
                      <button type="button" onClick={() => openModal('projectDecision', { ...project, action: 'Approve' })}>Approve</button>
                      <button type="button" onClick={() => openModal('projectDecision', { ...project, action: 'Reject' })}>Reject</button>
                    </div>
                  </div>
                </div>
              ))}
              {filteredProjects.length === 0 && (
                <div className="empty-state">No projects match the current filters.</div>
              )}
            </div>
          </section>
        )
      case 'Profile':
        return (
          <section className="panel info-panel">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-title-icon">◎</span>
                Company Profile
              </div>
              <button type="button" className="inline-action">Edit profile</button>
            </div>

            <div className="profile-grid">
              <div>
                <label>Company name</label>
                <p>{companyProfile.name}</p>
              </div>
              <div>
                <label>Email</label>
                <p>{companyProfile.email}</p>
              </div>
              <div>
                <label>Phone</label>
                <p>{companyProfile.phone}</p>
              </div>
              <div>
                <label>Website</label>
                <p>{companyProfile.website}</p>
              </div>
              <div>
                <label>Industry</label>
                <p>{companyProfile.industry}</p>
              </div>
              <div>
                <label>Location</label>
                <p>{companyProfile.location}</p>
              </div>
            </div>

            <div className="profile-description">
              <label>Description</label>
              <p>{companyProfile.description}</p>
            </div>
          </section>
        )
      default:
        return (
          <>
            <section className="content-grid">
              <div className="panel info-panel">
                <div className="panel-header">
                  <div className="panel-title">
                    <span className="panel-title-icon">◎</span>
                    Company Profile
                  </div>
                  <button type="button" className="inline-action">Edit profile</button>
                </div>

                <div className="profile-grid">
                  <div>
                    <label>Company name</label>
                    <p>{companyProfile.name}</p>
                  </div>
                  <div>
                    <label>Email</label>
                    <p>{companyProfile.email}</p>
                  </div>
                  <div>
                    <label>Phone</label>
                    <p>{companyProfile.phone}</p>
                  </div>
                  <div>
                    <label>Website</label>
                    <p>{companyProfile.website}</p>
                  </div>
                  <div>
                    <label>Industry</label>
                    <p>{companyProfile.industry}</p>
                  </div>
                  <div>
                    <label>Location</label>
                    <p>{companyProfile.location}</p>
                  </div>
                </div>

                <div className="profile-description">
                  <label>Description</label>
                  <p>{companyProfile.description}</p>
                </div>
              </div>

              <div className="panel info-panel">
                <div className="panel-header">
                  <div className="panel-title">
                    <span className="panel-title-icon">▣</span>
                    Recent Applications
                  </div>
                </div>

                <div className="stack-list">
                  {recentApplications.map((item) => (
                    <div key={`${item.student}-${item.date}`} className="mini-card">
                      <div>
                        <h4>{item.student}</h4>
                        <p>{item.internship}</p>
                      </div>
                      <div className="mini-meta">
                        <span>{item.date}</span>
                        <strong className={`status-badge ${item.status.toLowerCase().replace(/\s+/g, '-')}`}>
                          {item.status}
                        </strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="dashboard-metrics">
              {metrics.map((metric) => (
                <div key={metric.label} className="metric-card panel">
                  <div className="metric-label">{metric.label}</div>
                  <div className="metric-value">{metric.value}</div>
                  <div className="metric-trend">{metric.trend}</div>
                </div>
              ))}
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
              <span className="nav-icon">{tab === 'Overview' ? '◌' : tab === 'Internships' ? '▣' : tab === 'Applications' ? '◎' : tab === 'Projects' ? '◭' : '▤'}</span>
              {tab}
            </button>
          ))}
        </div>
      </aside>

      <main className="student-main">
        <section className="dashboard-top">
          <div className="welcome-card panel">
            <div className="section-label">COMPANY OVERVIEW</div>
            <h1>Welcome back, {email || 'NexaWorks'}.</h1>
            <p>
              Your hiring pipeline is strong this month. 12 new internship applications came in over the last 7 days.
            </p>

            <div className="readiness-row">
              <div className="score-ring" aria-label="Hiring score 88 percent">
                <div className="score-ring-inner">88</div>
              </div>

              <div className="readiness-meta">
                <div className="score-title">Hiring Score</div>
                <div className="score-rank">
                  <span className="score-rank-icon">◔</span>
                  High demand
                </div>
              </div>
            </div>
          </div>

          <div className="ai-card panel">
            <div className="ai-header">
              <span className="ai-badge">◌</span>
              <span>Recruitment Pulse</span>
              <span className="panel-square">▢</span>
            </div>

            <p>
              Frontend and product internships are leading interest this week. Consider increasing interview slots for the next batch.
            </p>

            <div className="suggestions">
              <button type="button" className="suggestion-pill">
                Post Spring Internship
                <span>→</span>
              </button>
              <button type="button" className="suggestion-pill">
                Review Applicants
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
                  {modal.type === 'profile' && 'Edit Company Profile'}
                  {modal.type === 'internship' && 'Edit Internship'}
                  {modal.type === 'delete' && 'Delete Internship'}
                  {modal.type === 'details' && 'Internship Details'}
                  {modal.type === 'decision' && `${modal.data?.action} Applicant`}
                  {modal.type === 'projectDecision' && `${modal.data?.action} Project`}
                </h3>
                <button type="button" className="modal-close" onClick={closeModal}>×</button>
              </div>

              {modal.type === 'profile' && (
                <div className="modal-form">
                  <label>
                    Company name
                    <input defaultValue={modal.data?.name || ''} />
                  </label>
                  <label>
                    Email
                    <input defaultValue={modal.data?.email || ''} />
                  </label>
                  <label>
                    Website
                    <input defaultValue={modal.data?.website || ''} />
                  </label>
                  <label>
                    Description
                    <textarea defaultValue={modal.data?.description || ''} rows="4" />
                  </label>
                  <div className="modal-actions">
                    <button type="button" className="secondary-button" onClick={closeModal}>Cancel</button>
                    <button type="button" className="primary-button" onClick={closeModal}>Save changes</button>
                  </div>
                </div>
              )}

              {modal.type === 'internship' && (
                <div className="modal-form">
                  <label>
                    Title
                    <input defaultValue={modal.data?.title || ''} />
                  </label>
                  <label>
                    Location
                    <input defaultValue={modal.data?.location || ''} />
                  </label>
                  <label>
                    Status
                    <select defaultValue={modal.data?.status || 'Pending'}>
                      <option>Pending</option>
                      <option>Approved</option>
                      <option>Rejected</option>
                    </select>
                  </label>
                  <div className="modal-actions">
                    <button type="button" className="secondary-button" onClick={closeModal}>Cancel</button>
                    <button type="button" className="primary-button" onClick={closeModal}>Update</button>
                  </div>
                </div>
              )}

              {modal.type === 'delete' && (
                <div className="modal-form">
                  <p>Are you sure you want to delete <strong>{modal.data?.title}</strong>? This action cannot be undone.</p>
                  <div className="modal-actions">
                    <button type="button" className="secondary-button" onClick={closeModal}>Keep</button>
                    <button type="button" className="primary-button danger" onClick={closeModal}>Delete</button>
                  </div>
                </div>
              )}

              {modal.type === 'details' && (
                <div className="modal-form">
                  <p><strong>Role:</strong> {modal.data?.title}</p>
                  <p><strong>Location:</strong> {modal.data?.location}</p>
                  <p><strong>Status:</strong> {modal.data?.status}</p>
                  <p><strong>Applicants:</strong> {modal.data?.applicants}</p>
                  <div className="modal-actions">
                    <button type="button" className="primary-button" onClick={closeModal}>Close</button>
                  </div>
                </div>
              )}

              {(modal.type === 'decision' || modal.type === 'projectDecision') && (
                <div className="modal-form">
                  <p>
                    {modal.type === 'decision'
                      ? `Confirm ${modal.data?.action.toLowerCase()} for ${modal.data?.name}?`
                      : `Confirm ${modal.data?.action.toLowerCase()} for ${modal.data?.student}'s project?`}
                  </p>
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
