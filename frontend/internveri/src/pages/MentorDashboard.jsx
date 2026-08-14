import React from 'react'

const studentsMock = [
  {
    id: 1,
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    collegeInternship: true,
    internships: [
      { id: 'I-101', title: 'Frontend Intern', company: 'Innovate Corp', status: 'Ongoing' },
    ],
    projects: [
      { id: 'P-1', title: 'React Dashboard', weekReports: 4 },
    ],
  },
  {
    id: 2,
    name: 'Rahul Verma',
    email: 'rahul.verma@example.com',
    collegeInternship: false,
    internships: [
      { id: 'I-102', title: 'Data Analyst Intern', company: 'Quantum Metrics', status: 'Ongoing' },
      { id: 'I-103', title: 'ML Intern', company: 'DataForge', status: 'Completed' },
    ],
    projects: [
      { id: 'P-2', title: 'Sales Forecasting', weekReports: 6 },
    ],
  },
  {
    id: 3,
    name: 'Anya Rao',
    email: 'anya.rao@example.com',
    collegeInternship: true,
    internships: [],
    projects: [],
  },
]

const companiesMock = [
  { id: 'C-1', name: 'Innovate Corp', verified: true },
  { id: 'C-2', name: 'Quantum Metrics', verified: true },
  { id: 'C-3', name: 'Small Startup X', verified: false },
]

export default function MentorDashboard({ email, onLogout }) {
  const totalStudents = studentsMock.length
  const ongoingInternships = studentsMock.flatMap((s) => s.internships).filter((i) => i.status === 'Ongoing')
  const collegePlaced = studentsMock.filter((s) => s.collegeInternship).length
  const selfPlaced = studentsMock.filter((s) => !s.collegeInternship && s.internships.length).length
  const verifiedCompanies = companiesMock.filter((c) => c.verified)

  return (
    <div className="student-dashboard-shell">
      <aside className="student-sidebar">
        <div className="sidebar-nav">
          <button type="button" className="nav-item">
            <span className="nav-icon">◫</span>
            Dashboard
          </button>
          <button type="button" className="nav-item">
            <span className="nav-icon">◌</span>
            Students
          </button>
          <button type="button" className="nav-item">
            <span className="nav-icon">◍</span>
            Reports
          </button>
          <button type="button" className="nav-item">
            <span className="nav-icon">▣</span>
            Companies
          </button>
          <button type="button" className="nav-item">
            <span className="nav-icon">◎</span>
            Profile
          </button>
        </div>
      </aside>

      <main className="student-main">
        <section className="dashboard-top">
          <div className="welcome-card panel">
            <div className="section-label">MENTOR OVERVIEW</div>

            <h1>Welcome back, {email || 'Mentor'}.</h1>

            <p>You are mentoring {totalStudents} students with {ongoingInternships.length} ongoing internships.</p>

            <div className="readiness-row">
              <div className="score-ring" aria-label="Students count">
                <div className="score-ring-inner">{totalStudents}</div>
              </div>

              <div className="readiness-meta">
                <div className="score-title">Students</div>
                <div className="score-rank">
                  <span className="score-rank-icon">◔</span>
                  Active mentees
                </div>
              </div>
            </div>
          </div>

          <div className="ai-card panel">
            <div className="ai-header">
              <span className="ai-badge">◌</span>
              <span>Quick Stats</span>
              <span className="panel-square">▢</span>
            </div>

            <p>
              Ongoing internships: <strong>{ongoingInternships.length}</strong>. Verified companies: <strong>{verifiedCompanies.length}</strong>.
            </p>

            <div className="suggestions">
              <div className="suggestion-pill">College placements: {collegePlaced}</div>
              <div className="suggestion-pill">Self-placed: {selfPlaced}</div>
            </div>
          </div>
        </section>

        <section className="insight-row">
          <div className="panel" style={{ padding: 18 }}>
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-title-icon">◎</span>
                Teacher Profile
              </div>
            </div>

            <div style={{ display: 'grid', gap: 8 }}>
              <strong>Name:</strong>
              <div>{email || 'Mentor Name'}</div>
              <strong>Role:</strong>
              <div>Teacher / Mentor</div>
              <strong>Assigned Students:</strong>
              <div>{totalStudents}</div>
            </div>
          </div>

          <div className="panel activity-panel">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-title-icon">▣</span>
                Ongoing Internships
              </div>
              <span className="streak-badge">{ongoingInternships.length} Active</span>
            </div>

            <div style={{ display: 'grid', gap: 10 }}>
              {ongoingInternships.map((intern) => (
                <div key={intern.id} className="application-card">
                  <div className="application-head">
                    <div>
                      <h4>{intern.title}</h4>
                      <p>{intern.company}</p>
                    </div>
                    <span className="status-pill">{intern.status}</span>
                  </div>
                </div>
              ))}
              {ongoingInternships.length === 0 && <div>No ongoing internships.</div>}
            </div>
          </div>
        </section>

        <section className="panel applications-panel">
          <h3>Students</h3>

          <div style={{ display: 'grid', gap: 12 }}>
            {studentsMock.map((s) => (
              <div key={s.id} className="application-card">
                <div className="application-head">
                  <div>
                    <h4>{s.name}</h4>
                    <p>{s.email}</p>
                  </div>
                  <span className="status-pill">{s.internships.length ? 'Has Internship' : 'No Internship'}</span>
                </div>

                <div style={{ marginTop: 10 }}>
                  <strong>Internships:</strong>
                  <ul>
                    {s.internships.length ? s.internships.map((i) => (
                      <li key={i.id}>{i.title} — {i.company} ({i.status})</li>
                    )) : <li>—</li>}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="recommended-section">
          <div className="recommended-header">
            <h3>Placement Source</h3>
          </div>

          <div className="recommended-grid">
            <div className="recommended-card">
              <h4>Through College</h4>
              <p>{collegePlaced} students</p>
            </div>

            <div className="recommended-card">
              <h4>Self-placed</h4>
              <p>{selfPlaced} students</p>
            </div>

            <div className="recommended-card">
              <h4>Verified Companies</h4>
              <p>{verifiedCompanies.length}</p>
            </div>
          </div>
        </section>

        <section className="panel" style={{ padding: 18, marginTop: 14 }}>
          <div className="panel-header">
            <div className="panel-title">
              <span className="panel-title-icon">▤</span>
              Student Projects & Weekly Reports
            </div>
          </div>

          <div style={{ display: 'grid', gap: 12 }}>
            {studentsMock.flatMap((s) => s.projects.map((p) => ({ ...p, studentName: s.name }))).map((proj) => (
              <div key={proj.id} className="recommended-card">
                <h4>{proj.title}</h4>
                <p>Student: {proj.studentName}</p>
                <p>Weekly reports: {proj.weekReports}</p>
              </div>
            ))}
            {studentsMock.flatMap((s) => s.projects).length === 0 && <div>No projects or reports yet.</div>}
          </div>
        </section>

        <div className="logout-row">
          <button type="button" onClick={onLogout} className="logout-button">
            Logout
          </button>
        </div>
      </main>
    </div>
  )
}
