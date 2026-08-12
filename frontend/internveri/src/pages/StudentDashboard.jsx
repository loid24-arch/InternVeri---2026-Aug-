import React from 'react'

const skillCompetency = [
  { label: 'Frontend (React, Vue)', level: 'Strong', width: '82%' },
  { label: 'Backend (Node, Python)', level: 'Proficient', width: '70%' },
  { label: 'Data Science (SQL, Pandas)', level: 'Developing', width: '56%' },
  { label: 'UI/UX Design', level: 'Basic', width: '32%' },
]

const activityCells = [
  1, 1, 1, 1, 1, 1, 1,
  1, 0, 1, 1, 0, 1, 1,
  1, 1, 1, 0, 1, 0, 1,
  1, 0, 1, 1, 1, 1, 0,
  0, 1, 1, 1, 1, 0, 1,
]

const applicationStages = [
  { label: 'Applied', active: true },
  { label: 'Shortlisted', active: true },
  { label: 'Interview', active: false },
  { label: 'Selected', active: false },
]

const recommendations = [
  {
    title: 'Frontend Developer Intern',
    company: 'Innovate Corp',
    salary: '$3,000 - $4,500 / mo',
    location: 'Seattle, WA',
    type: 'Full-time',
    ends: 'Ends in 5 days',
  },
  {
    title: 'Data Analytics Intern',
    company: 'Quantum Metrics',
    salary: '$25 / hr',
    location: 'Remote (US)',
    type: 'Part-time',
    ends: 'Ends in 12 days',
  },
  {
    title: 'UX Research Intern',
    company: 'Creative Cloud Inc',
    salary: '$4,000 / mo',
    location: 'Austin, TX',
    type: 'Summer',
    ends: 'Ends in 2 weeks',
  },
]

export default function StudentDashboard({ email, onLogout }) {
  return (
    <div className="student-dashboard-shell">
      <aside className="student-sidebar">
        <div className="sidebar-nav">
          <button type="button" className="nav-item active">
            <span className="nav-icon">◫</span>
            Dashboard
          </button>
          <button type="button" className="nav-item">
            <span className="nav-icon">◌</span>
            Explorer
          </button>
          <button type="button" className="nav-item">
            <span className="nav-icon">◍</span>
            Mentor AI
          </button>
          <button type="button" className="nav-item">
            <span className="nav-icon">▣</span>
            Roadmaps
          </button>
          <button type="button" className="nav-item">
            <span className="nav-icon">▤</span>
            Resources
          </button>
          <button type="button" className="nav-item">
            <span className="nav-icon">◭</span>
            Tracker
          </button>
          <button type="button" className="nav-item">
            <span className="nav-icon">◧</span>
            Coding Streak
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
            <div className="section-label">DASHBOARD OVERVIEW</div>


            <h1>Welcome back, Alex.</h1>

            <p>
              Your readiness profile is looking strong. You have 3 new internship
              matches based on your latest Python projects.
            </p>

            <div className="readiness-row">
              <div className="score-ring" aria-label="Readiness score 82 percent">
                <div className="score-ring-inner">82</div>
              </div>

              <div className="readiness-meta">
                <div className="score-title">Readiness Score</div>
                <div className="score-rank">
                  <span className="score-rank-icon">◔</span>
                  Top 5%
                </div>
              </div>
            </div>
          </div>

          <div className="ai-card panel">
            <div className="ai-header">
              <span className="ai-badge">◌</span>
              <span>Mentor AI Insight</span>
              <span className="panel-square">▢</span>
            </div>

            <p>
              “Based on your recent interest in Data Science roles, I noticed a
              significant gap in your SQL proficiency.”
            </p>

            <div className="suggestions">
              <button type="button" className="suggestion-pill">
                Start Advanced SQL Module
                <span>→</span>
              </button>
              <button type="button" className="suggestion-pill">
                View SQL Practice Projects
                <span>→</span>
              </button>
            </div>
          </div>
        </section>

        <section className="insight-row">
          <div className="panel skill-panel">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-title-icon">◎</span>
                Skill Competency
              </div>
            </div>

            <div className="skill-list">
              {skillCompetency.map((skill) => (
                <div className="skill-item" key={skill.label}>
                  <div className="skill-label-row">
                    <span>{skill.label}</span>
                    <small>{skill.level}</small>
                  </div>
                  <div className="bar-track">
                    <span className="bar-fill" style={{ width: skill.width }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel activity-panel">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-title-icon">▣</span>
                Activity Strak
              </div>
              <span className="streak-badge">12 Day Streak</span>
            </div>

            <div className="activity-grid" aria-label="Recent activity grid">
              {activityCells.map((cell, index) => (
                <span
                  key={`${cell}-${index}`}
                  className={`activity-cell ${cell === 1 ? 'active' : ''}`}
                />
              ))}
            </div>

            <div className="activity-footer">Last 3 weeks activity</div>
          </div>
        </section>

        <section className="panel applications-panel">
          <h3>Current Applications</h3>

          <div className="application-card">
            <div className="application-head">
              <div>
                <h4>Software Engineering Intern</h4>
                <p>TechFlow Systems • San Francisco (Remote)</p>
              </div>
              <span className="status-pill">In Progress</span>
            </div>

            <div className="timeline">
              {applicationStages.map((stage, index) => (
                <div
                  key={stage.label}
                  className={`timeline-step ${stage.active ? 'active' : ''}`}
                >
                  <span className="step-node" />
                  {index < applicationStages.length - 1 && <span className="step-line" />}
                  <span className="step-label">{stage.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="recommended-section">
          <div className="recommended-header">
            <h3>Recommended for You</h3>
            <button type="button">View All →</button>
          </div>

          <div className="recommended-grid">
            {recommendations.map((item) => (
              <article key={item.title} className="recommended-card">
                <div className="job-badge">{item.type}</div>
                <div className="job-icon">▣</div>

                <h4>{item.title}</h4>
                <p className="job-company">{item.company}</p>
                <div className="job-meta">
                  <span>{item.salary}</span>
                  <span>{item.location}</span>
                </div>

                <div className="job-footer">
                  <span>{item.ends}</span>
                  <button type="button">Apply Now</button>
                </div>
              </article>
            ))}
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