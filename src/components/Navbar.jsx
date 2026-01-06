import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import "../styles/navbar.css"; // ✅ external CSS

function Navbar({ role }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        // 🔹 fetch role from Firestore if needed
        const userDoc = await getDoc(doc(db, "users", currentUser.uid));
        if (userDoc.exists()) {
          // role is already passed in as prop, but you could sync here if desired
        }
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("✅ Logged out successfully");
      navigate("/login");
    } catch (error) {
      console.error("❌ Logout error:", error);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        {/* Students only */}
        {role === "student" && (
          <>
            <Link to="/home" className="navbar-link">Home</Link>
            <Link to="/leaderboard" className="navbar-link">Leaderboard</Link>
          </>
        )}

        {/* Seniors only */}
        {role === "senior" && (
          <Link to="/senior-dashboard" className="navbar-link">Senior Dashboard</Link>
        )}

        {/* Employees only */}
        {role === "employee" && (
          <Link to="/addmentor" className="navbar-link">AddMentor</Link>
        )}

        {/* Guests */}
        {!role && <Link to="/login" className="navbar-link">Login</Link>}
      </div>

      <div className="navbar-right">
        {user ? (
          <>
            {user.photoURL && (
              <img
                src={user.photoURL}
                alt={user.displayName || "User"}
                className="navbar-avatar"
              />
            )}
            <span className="navbar-name">{user.displayName}</span>
            <button onClick={handleLogout} className="navbar-logout">Logout</button>
          </>
        ) : (
          <span className="navbar-guest">Not logged in</span>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
