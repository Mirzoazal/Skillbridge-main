import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import SearchTutors from "./pages/SearchTutors";
import Session from "./pages/Session";
import SkillWallet from "./pages/Wallet";
import Profile from "./pages/Profile";
import TutorSessions from "./pages/TutorSessions";     
import TutorEarnings from "./pages/TutorEarnings";   
import TutorDashboard from "./pages/TutorDashboard";  

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/search" element={<SearchTutors />} />
        <Route path="/session/:sessionId" element={<Session />} />
        <Route path="/wallet" element={<SkillWallet />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/TutorSession" element={<TutorSessions />} />
        <Route path="/TutorEarnings" element={<TutorEarnings />} />
        <Route path="/TutorDashboard" element={<TutorDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;