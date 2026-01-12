import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import "../styles/navbar.css";

function Navbar({ role }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        // Optional: fetch role from Firestore if needed
        const userDoc = await getDoc(doc(db, "users", currentUser.uid));
        if (userDoc.exists()) {
          // You can sync role here if needed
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
      console.log("✅ Firebase sign-out successful");

      // 🔁 Force full reload to reset Firebase Auth state
      window.location.href = "/login";
    } catch (error) {
      console.error("❌ Logout error:", error);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        {role === "student" && (
          <>
            <Link to="/home" className="navbar-link">Home</Link>
            <Link to="/leaderboard" className="navbar-link">Leaderboard</Link>
          </>
        )}
        {role === "senior" && (
          <Link to="/senior-dashboard" className="navbar-link">Senior Dashboard</Link>
        )}
        {role === "employee" && (
          <Link to="/addmentor" className="navbar-link">AddMentor</Link>
        )}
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
