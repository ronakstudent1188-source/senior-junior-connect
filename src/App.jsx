// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Leaderboard from "./pages/Leaderboard";
import AddMentor from "./pages/AddMentor";
import Navbar from "./components/Navbar";
import SignupDoubleAuth from "./experimental/SignupDoubleAuth";
import UserList from "./experimental/UserList";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* replace /login with SignupDoubleAuth */}
        <Route path="/login" element={<SignupDoubleAuth />} />
        <Route path="/home" element={<Home />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/addmentor" element={<AddMentor />} />

        {/* optional: keep experimental routes for testing */}
        <Route path="/experimental-users" element={<UserList />} />
      </Routes>
    </>
  );
}

export default App;
