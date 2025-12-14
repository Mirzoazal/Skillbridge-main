import { Link, useNavigate } from "react-router-dom";
import "./Header.css";

export default function Header() {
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
          <Link to="/search" className="nav-link">
            Find Tutor
          </Link>
          <Link to="/wallet" className="nav-link">
            Wallet
          </Link>
          <Link to="/profile" className="nav-link">
            Profile
          </Link>

          <div className="user-section">
            <span className="greeting">Hello, {user.name || "Guest"}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}