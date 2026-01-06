import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Leaderboard from "./pages/Leaderboard";
import AddMentor from "./pages/AddMentor";
import Navbar from "./components/Navbar";
import SignupDoubleAuth from "./experimental/SignupDoubleAuth";
import UserList from "./experimental/UserList";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase"; // ✅ import Firestore
import { useEffect, useState } from "react";
import "./styles/global.css";
import "./styles/navbar.css";
import "./styles/auth.css";
import SeniorDashboard from "./pages/SeniorDashboard";

function App() {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null); // ✅ track Firestore role
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        // ✅ fetch role from Firestore
        const userDoc = await getDoc(doc(db, "users", currentUser.uid));
        if (userDoc.exists()) {
          setRole(userDoc.data().role);
        }
      } else {
        setUser(null);
        setRole(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <>
     {/* ✅ Only show Navbar for students */}
{!loading && user && role === "student" && <Navbar role={role} />}
      <Routes>
  {/* Auth routes */}
  <Route path="/" element={<SignupDoubleAuth />} />
  <Route path="/login" element={<SignupDoubleAuth />} />

  {/* Students only */}
  <Route
    path="/home"
    element={role === "student" ? <Home /> : <Navigate to="/login" />}
  />
  <Route
    path="/leaderboard"
    element={role === "student" ? <Leaderboard /> : <Navigate to="/login" />}
  />

  {/* Seniors only */}
  <Route
    path="/senior-dashboard"
    element={role === "senior" ? <SeniorDashboard /> : <Navigate to="/login" />}
  />

  {/* Employees only */}
  <Route
    path="/addmentor"
    element={role === "employee" ? <AddMentor /> : <Navigate to="/login" />}
  />

  {/* Experimental route */}
  <Route path="/experimental-users" element={<UserList />} />
</Routes>

    </>
  );
}

export default App;
