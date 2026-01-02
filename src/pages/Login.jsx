import { useState } from 'react'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    if (username && password) {
      alert(`Welcome, ${username}! You are now logged in.`)
    } else {
      alert('Please enter both username and password.')
    }
  }

  return (
    <div style={styles.page}>
      {/* Hero Section */}
      <header style={styles.hero}>
        <h1 style={styles.heroTitle}>Login</h1>
        <p style={styles.heroSubtitle}>Access mentorship and guidance by logging in</p>
      </header>

      {/* Login Card */}
      <form style={styles.card} onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="👤 Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
        />
        <input
          type="password"
          placeholder="🔒 Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Login</button>
      </form>
    </div>
  )
}

const styles = {
  page: { background: '#f5f5f5', minHeight: '100vh', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  hero: { textAlign: 'center', marginBottom: '30px' },
  heroTitle: { fontSize: '2.5rem', margin: '10px 0', color: '#2e7d32' }, // emerald green
  heroSubtitle: { fontSize: '1.2rem', color: '#555' },
  card: { background: '#fff', borderRadius: 12, padding: 30, width: '100%', maxWidth: 400, boxShadow: '0 4px 10px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', gap: 16 },
  input: { padding: '12px 14px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' },
  button: { padding: '12px 14px', background: '#f9a825', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: '1rem', transition: 'background 0.2s' } // gold button
}

export default Login
