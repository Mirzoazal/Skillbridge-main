
import TutorHeader from "../components/TutorHeader";  
import { Link } from "react-router-dom";
import "./Dashboard.css";

export default function TutorDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const upcomingSessions = [
    { id: 1, learner: "Emma Wilson", skill: "Advanced Excel & VBA", time: "Dec 15, 10:00 AM" },
    { id: 2, learner: "Liam Chen", skill: "Public Speaking Mastery", time: "Dec 16, 2:00 PM" },
    { id: 3, learner: "Sophia Martinez", skill: "Guitar Chords", time: "Dec 17, 11:30 AM" },
  ];

  const stats = {
    totalSessions: 24,
    totalLearners: 12,
    creditsEarned: 96,
    averageRating: 4.9,
  };

  return (
    <>
      <TutorHeader />

      <div className="tutor-dashboard-container">
    
        <div className="welcome-section">
          <h1 className="welcome-title">
            Welcome back, <span className="user-name">{user.name || "Tutor"}</span>!
          </h1>
          <p className="welcome-subtitle">
            Your students are ready to learn from your expertise.
          </p>
        </div>


        <section className="stats-overview">
          <div className="stat-card">
            <div className="stat-value">{stats.totalSessions}</div>
            <div className="stat-label">Sessions Taught</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.totalLearners}</div>
            <div className="stat-label">Unique Learners</div>
          </div>
          <div className="stat-card highlight">
            <div className="stat-value">{stats.creditsEarned}</div>
            <div className="stat-label">Credits Earned</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.averageRating} ⭐</div>
            <div className="stat-label">Average Rating</div>
          </div>
        </section>


        <section className="upcoming-sessions">
          <h2 className="section-title">Upcoming Sessions</h2>
          <div className="sessions-card">
            {upcomingSessions.length > 0 ? (
              <div className="sessions-list">
                {upcomingSessions.map((session) => (
                  <div key={session.id} className="session-item">
                    <div className="session-dot"></div>
                    <div>
                      <strong>{session.skill}</strong> with {session.learner}
                      <div className="session-time">{session.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="empty-text">No upcoming sessions — your calendar is open!</p>
            )}
          </div>
        </section>

   
        <section className="quick-actions">
          <h2 className="section-title">Quick Actions</h2>
          <div className="actions-grid">
            <Link to="/TutorSession" className="action-card">
              <h3>Manage Sessions</h3>
              <p>View, prepare, and start your tutoring sessions</p>
            </Link>

            <Link to="/TutorEarnings" className="action-card">
              <h3>Earnings Dashboard</h3>
              <p>Track credits and teaching impact</p>
            </Link>

            <Link to="/profile" className="action-card">
              <h3>Update Profile</h3>
              <p>Edit your bio, availability, and skills offered</p>
            </Link>
          </div>
        </section>

     
        <section className="cta-section">
          <div className="cta-card">
            <h2>Ready to teach today?</h2>
            <p>Your knowledge can change someone's path — let's make an impact.</p>
            <Link to="/tutor/sessions" className="cta-button">
              View All Sessions
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}