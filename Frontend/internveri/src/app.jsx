import { useState } from 'react'

function App() {
  const [navOpen, setNavOpen] = useState(false)
  const [role, setRole] = useState('student')
  const [isRegister, setIsRegister] = useState(false)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const toggleNav = () => {
    setNavOpen((value) => !value)
  }

  const roleLabel = role === 'student' ? 'Student' : 'Mentor'

  const roleDescription =
    role === 'student'
      ? 'Sign in to manage applications, deadlines, and internship progress.'
      : 'Sign in to review assignments, mentor students, and track internship activities.'

  const handleLogin = async (event) => {
    event.preventDefault()
    setMessage('Logging in...')

    try {
      const response = await fetch('http://127.0.0.1:8000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          role,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage(data.message || 'Login successful')
      } else {
        setMessage(data.detail || data.message || 'Login failed')
      }
    } catch (error) {
      console.error(error)
      setMessage('Cannot connect to backend')
    }
  }

  const handleRegister = async (event) => {
    event.preventDefault()
    setMessage('Creating account...')

    try {
      const response = await fetch('http://127.0.0.1:8000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          role,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage('Registration successful! You can now login.')
        setIsRegister(false)
        setPassword('')
      } else {
        setMessage(data.detail || data.message || 'Registration failed')
      }
    } catch (error) {
      console.error(error)
      setMessage('Cannot connect to backend')
    }
  }

  const openRegister = () => {
    setIsRegister(true)
    setMessage('')
  }

  const openLogin = () => {
    setIsRegister(false)
    setMessage('')
  }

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
          <a href="#home" className="nav-link">Home</a>
          <a href="#features" className="nav-link">Features</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#contact" className="nav-link">Contact</a>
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

          <p className="hero-subtitle">
            Verify. Connect. Grow.
          </p>

          <p>
            Create a better internship experience with Internveri.
            Our platform connects students and mentors, streamlining
            the internship process and ensuring a seamless experience
            for all parties involved.
          </p>
        </section>

        <section className="login-section" id="login">
          <div className="login-card">

            <div
              className="login-switch"
              role="tablist"
              aria-label="User roles"
            >
              <button
                type="button"
                className={`role-button ${
                  role === 'student' ? 'active' : ''
                }`}
                onClick={() => setRole('student')}
              >
                Student
              </button>

              <button
                type="button"
                className={`role-button ${
                  role === 'mentor' ? 'active' : ''
                }`}
                onClick={() => setRole('mentor')}
              >
                Mentor
              </button>
            </div>

            <div className="login-header">

              <h2>
                {isRegister
                  ? `Create ${roleLabel} Account`
                  : `Login as ${roleLabel}`}
              </h2>

              <p>
                {isRegister
                  ? `Create your ${roleLabel.toLowerCase()} account on Internveri.`
                  : roleDescription}
              </p>

            </div>

            <form
              className="login-form"
              onSubmit={isRegister ? handleRegister : handleLogin}
            >

              <label htmlFor="email">
                Email
              </label>

              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />

              <label htmlFor="password">
                Password
              </label>

              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />

              <button
                type="submit"
                className="login-submit"
              >
                {isRegister
                  ? 'Create Account'
                  : `Login as ${roleLabel}`}
              </button>

              {!isRegister ? (
                <p className="create-account">
                  New here?{' '}

                  <button
                  type="button"
                  onClick={() => {
                  alert("Button clicked!")
                  setIsRegister(true)
                  setMessage("")
                  }}
                  style={{
                   background: 'none',
                   border: 'none',
                   padding: 0,
                   cursor: 'pointer',
                   font: 'inherit',
                   color: 'inherit',
                   fontWeight: 'bold',
                   }}
                   >
                   Create an account
                 </button>
                </p>
              ) : (
                <p className="create-account">
                  Already have an account?{' '}

                  <button
                    type="button"
                    onClick={openLogin}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      font: 'inherit',
                      color: 'inherit',
                      fontWeight: 'bold',
                    }}
                  >
                    Login
                  </button>
                </p>
              )}

              {message && (
                <p className="login-message">
                  {message}
                </p>
              )}

            </form>

          </div>
        </section>

      </main>
    </>
  )
}

export default App
