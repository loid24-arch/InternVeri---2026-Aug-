import { useState } from 'react'

function App() {
  const [navOpen, setNavOpen] = useState(false)
  const [role, setRole] = useState('student')

  const toggleNav = () => {
    setNavOpen((value) => !value)
  }

  const roleLabel = role === 'student' ? 'Student' : 'Mentor'
  const roleDescription =
    role === 'student'
      ? 'Sign in to manage applications, deadlines, and internship progress.'
      : 'Sign in to review assignments, mentor students, and track internship activities.'

  return (
    <>
      <header className="navbar">
        <div className="brand">
          <span className="brand-mark">I</span>
          <div>
            <div className="brand-name">Internveri</div>
            <div className="brand-tag">Internship platform</div>
          </div>
        </div>

        <nav className={`nav ${navOpen ? 'active' : ''}`}>
          <a href="#home" className="nav-link">
            Home
          </a>
          <a href="#features" className="nav-link">
            Features
          </a>
          <a href="#about" className="nav-link">
            About
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
        </nav>

        <button
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={navOpen}
          onClick={toggleNav}
        >
          ☰
        </button>
      </header>

      <main className="page-shell">
        <section className="hero" id="home">
          <h1>Welcome to Internveri</h1>
          <p className="hero-subtitle">Verify. Connect. Grow.</p>
          <p>
            Create a better internship experience with Internveri. Our platform connects students and mentors, streamlining the internship process and ensuring a seamless experience for all parties involved.
          </p>
        </section>

        <section className="login-section" id="login">
          <div className="login-card">
            <div className="login-switch" role="tablist" aria-label="Login roles">
              <button
                type="button"
                className={`role-button ${role === 'student' ? 'active' : ''}`}
                role="tab"
                aria-selected={role === 'student'}
                onClick={() => setRole('student')}
              >
                Student
              </button>
              <button
                type="button"
                className={`role-button ${role === 'mentor' ? 'active' : ''}`}
                role="tab"
                aria-selected={role === 'mentor'}
                onClick={() => setRole('mentor')}
              >
                Mentor
              </button>
            </div>

            <div className="login-header">
              <h2>Login as {roleLabel}</h2>
              <p>{roleDescription}</p>
            </div>

            <form className="login-form" onSubmit={(event) => event.preventDefault()}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />

              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                required
              />

              <button type="submit" className="login-submit">
                Login as {roleLabel}
              </button>

              <p className="create-account">
                New here? <a href="#signup">Create an account</a>
              </p>
            </form>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
