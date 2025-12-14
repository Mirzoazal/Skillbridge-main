// src/components/TutorHeader.jsx
import { Link, useNavigate } from "react-router-dom";


export default function TutorHeader() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/dashboard" className="logo">
          SkillBridge
        </Link>

        <nav className="nav">
          <Link to="/TutorSession" className="nav-link">
            Sessions
          </Link>
          <Link to="/TutorEarnings" className="nav-link">
            Earnings
          </Link>
          <Link to="/profile" className="nav-link">
            Profile
          </Link>

          <div className="user-section">
            <span className="greeting">Tutor: {user.name || "Guest"}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}