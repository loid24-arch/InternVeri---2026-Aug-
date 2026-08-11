import React from 'react'

export default function MentorDashboard({ email, onLogout }) {
  return (
    <main className="page-shell">
      <section className="dashboard">
        <h1>Mentor Dashboard</h1>
        <p>Welcome back, {email || 'mentor'}.</p>
        <button type="button" onClick={onLogout} className="login-submit">
          Logout
        </button>
      </section>
    </main>
  )
}
