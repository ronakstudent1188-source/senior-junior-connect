import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { auth } from '../firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'

function Navbar() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })
    return () => unsubscribe()
  }, [])

  const handleLogout = async () => {
    try {
      await signOut(auth)
      alert("✅ Logged out successfully")
    } catch (error) {
      console.error("❌ Logout error:", error)
    }
  }

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <Link to="/home" style={styles.link}>Home</Link>
        <Link to="/login" style={styles.link}>Login</Link>
        <Link to="/leaderboard" style={styles.link}>Leaderboard</Link>
        <Link to="/addmentor" style={styles.link}>AddMentor</Link>
      </div>

      <div style={styles.right}>
        {user ? (
          <>
            <img
              src={user.photoURL}
              alt={user.displayName}
              style={styles.avatar}
            />
            <span style={styles.name}>{user.displayName}</span>
            <button onClick={handleLogout} style={styles.logout}>Logout</button>
          </>
        ) : (
          <span style={styles.guest}>Not logged in</span>
        )}
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 24px',
    background: '#2e7d32', // emerald green
    color: '#fff',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
  },
  left: { display: 'flex', gap: '20px' },
  link: { color: '#fff', textDecoration: 'none', fontWeight: '500' },
  right: { display: 'flex', alignItems: 'center', gap: '12px' },
  avatar: { width: 32, height: 32, borderRadius: '50%' },
  name: { fontSize: '0.9rem', fontWeight: '500' },
  logout: {
    padding: '6px 12px',
    background: '#f9a825', // gold accent
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    color: '#fff',
    fontWeight: '500'
  },
  guest: { fontSize: '0.9rem', opacity: 0.8 }
}

export default Navbar
