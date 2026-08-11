import React from 'react'

export default function StudentDashboard({ email, onLogout }) {
  return (
    <main className="page-shell">
      <section className="dashboard">
        <h1>Student Dashboard</h1>
        <p>Welcome back, {email || 'student'}.</p>
        <button type="button" onClick={onLogout} className="login-submit">
          Logout
        </button>
      </section>
    </main>
  )
}
