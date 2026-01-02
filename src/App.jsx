import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Leaderboard from './pages/Leaderboard'
import AddMentor from './pages/AddMentor'   // ✅ new import
import Navbar from './components/Navbar'

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/add-mentor" element={<AddMentor />} />   {/* ✅ new route */}
      </Routes>
    </div>
  )
}

export default App
