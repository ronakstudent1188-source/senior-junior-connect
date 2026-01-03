import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { auth } from '../firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import "../styles/navbar.css"; // ✅ import external CSS

function Navbar() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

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
      navigate("/login")   // ✅ force redirect after logout
    } catch (error) {
      console.error("❌ Logout error:", error)
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-left">
  <Link to="/home" className="navbar-link">Home</Link>
  {!user && <Link to="/login" className="navbar-link">Login</Link>}
  <Link to="/leaderboard" className="navbar-link">Leaderboard</Link>
  {user?.role === "employee" && (
    <Link to="/addmentor" className="navbar-link">AddMentor</Link>
  )}
</div>


      <div className="navbar-right">
        {user ? (
          <>
            <img
              src={user.photoURL}
              alt={user.displayName}
              className="navbar-avatar"
            />
            <span className="navbar-name">{user.displayName}</span>
            <button onClick={handleLogout} className="navbar-logout">Logout</button>
          </>
        ) : (
          <span className="navbar-guest">Not logged in</span>
        )}
      </div>
    </nav>
  )
}

export default Navbar
