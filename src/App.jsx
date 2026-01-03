import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Leaderboard from "./pages/Leaderboard";
import AddMentor from "./pages/AddMentor";
import Navbar from "./components/Navbar";
import SignupDoubleAuth from "./experimental/SignupDoubleAuth";
import UserList from "./experimental/UserList";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import "./styles/global.css";
import "./styles/navbar.css";
import "./styles/auth.css";
import { Navigate } from "react-router-dom";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // ✅ track auth check

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false); // ✅ auth check finished
    });
    return () => unsubscribe();
  }, []);

  return (
    <>
      {/* ✅ Only show Navbar if user exists AND auth check is done */}
      {!loading && user && <Navbar />}

      <Routes>
        <Route path="/" element={<SignupDoubleAuth />} />
        <Route path="/login" element={<SignupDoubleAuth />} />

        <Route path="/home" element={<Home />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/addmentor" element={ user?.role === "employee" ? <AddMentor /> : <Navigate to="/home" />
  }
/>
        <Route path="/experimental-users" element={<UserList />} />
      </Routes>
    </>
  );
}

export default App;
