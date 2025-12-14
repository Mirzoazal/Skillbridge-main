import Header from "../components/Header";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

export default function Profile() {
  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
  const [name, setName] = useState(storedUser.name || "");
  const [role, setRole] = useState(storedUser.role || "learner");

  const navigate = useNavigate();

  const completedSessions = 5;
  const earnedSkills = [
    "Excel Basics",
    "Public Speaking",
    "Guitar Chords",
    "Python Programming",
    "Digital Marketing",
  ];

  const handleSave = () => {
    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }
    localStorage.setItem("user", JSON.stringify({ name: name.trim(), role }));
    alert("Profile updated successfully!");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const isLearner = role === "learner";

  return (
    <>
      <Header />

      <div className="profile-container">
        <div className="profile-header">
          <h1 className="profile-title">My Profile</h1>
          <p className="profile-subtitle">
            Manage your personal information, view your learning progress, and access key features.
          </p>
        </div>

        {/* Personal Information */}
        <section className="profile-section">
          <div className="section-card">
            <h2 className="section-heading">Personal Information</h2>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
              />
            </div>

            <div className="form-group">
              <label>Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="learner">Learner</option>
                <option value="tutor">Tutor</option>
              </select>
            </div>

            <button className="save-btn" onClick={handleSave}>
              Save Changes
            </button>
          </div>
        </section>

        {/* Activity & Progress */}
        <section className="profile-section">
          <div className="section-card">
            <h2 className="section-heading">Activity & Progress</h2>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-value">{completedSessions}</div>
                <div className="stat-label">Completed Sessions</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{earnedSkills.length}</div>
                <div className="stat-label">Skills Earned</div>
              </div>
            </div>

            <div className="skills-list">
              <h3>Your Earned Skills</h3>
              <div className="skills-tags">
                {earnedSkills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="profile-section">
          <div className="section-card">
            <h2 className="section-heading">Quick Actions</h2>
            <div className="actions-grid">
              {isLearner ? (
                <>
                  <button
                    className="action-btn"
                    onClick={() => navigate("/search")}
                  >
                    Search Tutors
                  </button>
                  <button
                    className="action-btn"
                    onClick={() => navigate("/wallet")}
                  >
                    View Skill Wallet
                  </button>
                </>
              ) : (
                <>
                  <button className="action-btn">
                    View Tutoring Sessions
                  </button>
                  <button className="action-btn">
                    Manage Offered Skills
                  </button>
                </>
              )}
              <button className="action-btn logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}