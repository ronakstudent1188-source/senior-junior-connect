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
      {/* ✅ Only show Navbar if user exists AND auth check is done */}
      {!loading && user && role && <Navbar />}


      <Routes>
        <Route path="/" element={<SignupDoubleAuth />} />
        <Route path="/login" element={<SignupDoubleAuth />} />

        <Route path="/home" element={<Home />} />
        <Route path="/leaderboard" element={<Leaderboard />} />

        {/* ✅ Officials only: AddMentor */}
        <Route
          path="/addmentor"
          element={
            role === "employee" ? <AddMentor /> : <Navigate to="/home" />
          }
        />

        <Route path="/experimental-users" element={<UserList />} />
      </Routes>
    </>
  );
}

export default App;
